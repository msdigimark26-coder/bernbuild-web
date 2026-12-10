"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { httpsCallable } from "firebase/functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/shared/Section";
import type { Dictionary } from "@/dictionaries";
import { localePath, type Locale } from "@/lib/i18n";
import { getFirebaseClient } from "@/lib/firebase-client";
import {
  clearRecoveryCredentials,
  loadRecoveryCredentials,
  saveRecoveryCredentials,
  type RecoveryCredentials,
} from "@/lib/account-deletion-storage";
import { mapBackendDetail } from "@/lib/account-deletion-errors";

type DeletionStatus = "in_progress" | "failed" | "completed";
type DeletionResponse = { jobId?: string; status?: DeletionStatus; stage?: string; completedAt?: string; recoveryToken?: string };

export function DeleteAccountPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const d = t.deletion;
  const client = getFirebaseClient();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reauthPassword, setReauthPassword] = useState("");
  const [recentlyAuthenticated, setRecentlyAuthenticated] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [recovery, setRecovery] = useState<RecoveryCredentials | null>(null);
  const [status, setStatus] = useState<DeletionStatus | null>(null);
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!client) {
      queueMicrotask(() => setAuthLoading(false));
      return;
    }
    const unsubscribe = onAuthStateChanged(client.auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });
    loadRecoveryCredentials()
      .then(setRecovery)
      .catch(() => setError(d.cryptoError));
    return () => unsubscribe();
  }, [client, d.cryptoError]);

  useEffect(() => {
    if (!recovery || !client) return;
    void checkStatus(recovery);
  }, [recovery, client]);

  async function refreshRecentAuth() {
    if (!client?.auth.currentUser) return false;
    const result = await client.auth.currentUser.getIdTokenResult(true);
    const authTime = typeof result.claims.auth_time === "number" ? result.claims.auth_time : 0;
    const seconds = Math.floor(Date.now() / 1000) - authTime;
    const recent = seconds >= 0 && seconds <= 300;
    setRecentlyAuthenticated(recent);
    return recent;
  }

  function backendError(errorValue: unknown) {
    const firebaseError = errorValue as { code?: string; message?: string };
    const code = firebaseError.code?.replace("functions/", "") ?? "INTERNAL";
    const message = firebaseError.message ?? "";
    if (message.includes("requires-recent-login")) return d.recentLogin;
    return mapBackendDetail(code, message, d);
  }

  async function handleEmailSignIn(event: React.FormEvent) {
    event.preventDefault();
    if (!client) return;
    setBusy(true);
    setError("");
    try {
      await signInWithEmailAndPassword(client.auth, email.trim(), password);
      setPassword("");
    } catch (errorValue) {
      setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleSignIn() {
    if (!client) return;
    setBusy(true);
    setError("");
    try {
      await signInWithPopup(client.auth, new GoogleAuthProvider());
    } catch (errorValue) {
      setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function handleReauthentication() {
    if (!client?.auth.currentUser) return;
    setBusy(true);
    setError("");
    try {
      const currentUser = client.auth.currentUser;
      const google = currentUser.providerData.some((provider) => provider.providerId === "google.com");
      if (google) {
        await reauthenticateWithPopup(currentUser, new GoogleAuthProvider());
      } else {
        if (!reauthPassword) throw new Error("password-required");
        const credential = EmailAuthProvider.credential(currentUser.email ?? "", reauthPassword);
        await reauthenticateWithCredential(currentUser, credential);
      }
      await refreshRecentAuth();
      setReauthPassword("");
    } catch (errorValue) {
      if ((errorValue as Error).message === "password-required") setError(d.recentLogin);
      else setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function startDeletion() {
    if (!client?.auth.currentUser || !confirmed) return;
    const recent = await refreshRecentAuth();
    if (!recent) {
      setError(d.recentLogin);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const callable = httpsCallable<Record<string, never>, DeletionResponse>(client.functions, "deleteUserAccount");
      const response = await callable({});
      const data = response.data;
      if (!data.jobId || !data.recoveryToken) throw new Error("invalid-response");
      const credentials = { jobId: data.jobId, recoveryToken: data.recoveryToken };
      await saveRecoveryCredentials(credentials);
      setRecovery(credentials);
      setStatus(data.status ?? "in_progress");
      setStage(data.stage ?? "");
      await checkStatus(credentials);
    } catch (errorValue) {
      if ((errorValue as Error).message === "invalid-response") setError(d.internal);
      else setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function checkStatus(credentials: RecoveryCredentials) {
    if (!client) return;
    setBusy(true);
    setError("");
    try {
      const callable = httpsCallable<{ jobId: string; recoveryToken: string }, DeletionResponse>(
        client.functions,
        "getAccountDeletionStatus",
      );
      const response = await callable(credentials);
      const data = response.data;
      if (data.status) setStatus(data.status);
      if (data.stage) setStage(data.stage);
      if (data.status === "completed") await completeDeletion();
    } catch (errorValue) {
      setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function finalizeDeletion() {
    if (!client) return;
    setBusy(true);
    setError("");
    try {
      if (client.auth.currentUser) {
        const recent = await refreshRecentAuth();
        if (!recent) {
          setError(d.recentLogin);
          return;
        }
        const callable = httpsCallable<Record<string, never>, DeletionResponse>(client.functions, "finalizeAccountDeletion");
        const response = await callable({});
        if (response.data.status === "completed") await completeDeletion();
        else {
          setStatus(response.data.status ?? "in_progress");
          setStage(response.data.stage ?? "");
        }
      } else {
        if (!recovery) throw new Error("missing-recovery");
        const callable = httpsCallable<RecoveryCredentials, DeletionResponse>(client.functions, "finalizeAccountDeletion");
        const response = await callable(recovery);
        if (response.data.status === "completed") await completeDeletion();
        else {
          setStatus(response.data.status ?? "in_progress");
          setStage(response.data.stage ?? "");
        }
      }
    } catch (errorValue) {
      if ((errorValue as Error).message === "missing-recovery") setError(d.recoveryMissing);
      else setError(backendError(errorValue));
    } finally {
      setBusy(false);
    }
  }

  async function completeDeletion() {
    if (pollRef.current) clearInterval(pollRef.current);
    await clearRecoveryCredentials();
    setRecovery(null);
    setStatus("completed");
    setStage(d.stages[d.stages.length - 1] ?? "");
    setConfirmed(false);
    if (client?.auth.currentUser) await signOut(client.auth).catch(() => undefined);
  }

  useEffect(() => {
    if (!recovery || status !== "in_progress" || !client) return;
    pollRef.current = setInterval(() => void checkStatus(recovery), 4000);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [recovery, status, client]);

  const normalizedStage = stage.toLowerCase();
  const stageTokens = ["eligibility", "cleaning user", "collaboration", "storage", "retention", "auth", "completed"];
  let stageIndex = d.stages.findIndex((label) => normalizedStage.includes(label.toLowerCase()) || stage === label);
  if (stageIndex < 0) stageIndex = stageTokens.findIndex((token) => normalizedStage.includes(token));

  return (
    <Container className="max-w-4xl py-12 sm:py-20">
      <div className="rounded-card border border-border bg-surface p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-strong">{d.heading}</p>
        <h1 className="mt-2 text-h1 font-bold">{d.heading}</h1>
        <p className="mt-4 max-w-2xl text-muted">{d.intro}</p>

        {!client ? (
          <section className="mt-8 rounded-card border border-accent/50 bg-background p-5" role="alert">
            <h2 className="text-h3 font-bold">{d.configTitle}</h2>
            <p className="mt-3 text-sm text-muted">{d.configText}</p>
          </section>
        ) : status === "completed" ? (
          <section className="mt-8 rounded-card border border-border bg-background p-6" aria-live="polite">
            <h2 className="text-h3 font-bold text-brand">{d.completedTitle}</h2>
            <p className="mt-3 text-muted">{d.completedText}</p>
            <Link href={localePath(lang, "/")} className="mt-6 inline-flex min-h-11 items-center rounded-button bg-primary px-5 py-2 text-sm font-semibold text-white">
              {d.homeLink}
            </Link>
          </section>
        ) : (
          <>
            {authLoading ? (
              <p className="mt-8 text-muted" role="status">{d.processing}</p>
            ) : !user ? (
              <section className="mt-8 rounded-card border border-border bg-background p-5 sm:p-6" aria-labelledby="auth-heading">
                <h2 id="auth-heading" className="text-h3 font-bold">{d.authTitle}</h2>
                <p className="mt-2 text-sm text-muted">{d.authIntro}</p>
                <form className="mt-5 grid gap-4" onSubmit={handleEmailSignIn}>
                  <label className="grid gap-2 text-sm font-medium" htmlFor="delete-email">
                    {d.email}
                    <Input id="delete-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                  </label>
                  <label className="grid gap-2 text-sm font-medium" htmlFor="delete-password">
                    {d.password}
                    <Input id="delete-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                  </label>
                  <Button type="submit" size="lg" disabled={busy}>{d.emailSignIn}</Button>
                </form>
                <div className="my-5 flex items-center gap-3 text-xs text-muted" aria-hidden="true">
                  <span className="h-px flex-1 bg-border" /> Google <span className="h-px flex-1 bg-border" />
                </div>
                <Button type="button" variant="outline" size="lg" className="w-full" onClick={handleGoogleSignIn} disabled={busy}>{d.googleSignIn}</Button>
              </section>
            ) : (
              <section className="mt-8 grid gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-background p-5">
                  <p className="text-sm"><span className="text-muted">{d.signedInAs}: </span><strong>{user.email ?? user.displayName ?? user.uid}</strong></p>
                  <Button type="button" variant="outline" onClick={() => client && signOut(client.auth)}>{d.signOut}</Button>
                </div>

                {!recentlyAuthenticated && (
                  <div className="rounded-card border border-border bg-background p-5 sm:p-6">
                    <h2 className="text-h3 font-bold">{d.reauthTitle}</h2>
                    <p className="mt-2 text-sm text-muted">{d.reauthIntro}</p>
                    {user.providerData.some((provider) => provider.providerId === "google.com") ? (
                      <Button type="button" className="mt-5" onClick={handleReauthentication} disabled={busy}>{d.reauthGoogle}</Button>
                    ) : (
                      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                        <label className="grid gap-2 text-sm font-medium" htmlFor="reauth-password">
                          {d.reauthPassword}
                          <Input id="reauth-password" type="password" autoComplete="current-password" value={reauthPassword} onChange={(event) => setReauthPassword(event.target.value)} />
                        </label>
                        <Button type="button" onClick={handleReauthentication} disabled={busy}>{d.reauthButton}</Button>
                      </div>
                    )}
                  </div>
                )}

                {recentlyAuthenticated && (
                  <div className="grid gap-6">
                    <section className="rounded-card border border-border bg-background p-5 sm:p-6">
                      <h2 className="text-h3 font-bold">{d.disclosureTitle}</h2>
                      <p className="mt-2 text-sm text-muted">{d.disclosureIntro}</p>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
                        {d.disclosureItems.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <h3 className="mt-6 font-bold">{d.notDeletedTitle}</h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
                        {d.notDeletedItems.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <label className="mt-6 flex min-h-11 items-start gap-3 text-sm font-medium">
                        <input type="checkbox" className="mt-1 size-5 accent-[var(--color-accent)]" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} />
                        <span>{d.confirmLabel}</span>
                      </label>
                      <Button type="button" variant="accent" size="lg" className="mt-5" onClick={startDeletion} disabled={busy || !confirmed}>
                        {busy ? d.processing : d.deleteButton}
                      </Button>
                    </section>
                  </div>
                )}
              </section>
            )}

            {recovery && status && (
              <section className="mt-8 rounded-card border border-border bg-background p-5 sm:p-6" aria-live="polite">
                <h2 className="text-h3 font-bold">{d.progressTitle}</h2>
                <p className="mt-2 text-sm text-muted">
                  {status === "in_progress" ? d.statusInProgress : status === "failed" ? d.statusFailed : d.statusCompleted}
                </p>
                <ol className="mt-5 grid gap-2 sm:grid-cols-2">
                  {d.stages.map((label, index) => (
                    <li key={label} className={`rounded-button border p-3 text-sm ${index <= stageIndex ? "border-brand bg-primary-light" : "border-border text-muted"}`}>
                      {index + 1}. {label}
                    </li>
                  ))}
                </ol>
                {status === "in_progress" && (
                  <div className="mt-5">
                    <p className="text-sm text-muted">{d.recoveryIntro}</p>
                    <Button type="button" variant="outline" className="mt-4" onClick={() => void finalizeDeletion()} disabled={busy}>{d.finalizeButton}</Button>
                  </div>
                )}
              </section>
            )}

            {recovery && !status && (
              <section className="mt-8 rounded-card border border-border bg-background p-5">
                <h2 className="text-h3 font-bold">{d.recoveryTitle}</h2>
                <p className="mt-2 text-sm text-muted">{d.recoveryAvailable}</p>
                <Button type="button" className="mt-4" onClick={() => void checkStatus(recovery)} disabled={busy}>{d.recoveryButton}</Button>
              </section>
            )}

            {error && (
              <p className="mt-6 rounded-button border border-accent/50 bg-background p-4 text-sm" role="alert">{error}</p>
            )}
          </>
        )}
      </div>
    </Container>
  );
}
