"use client";

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFunctions, type Functions } from "firebase/functions";

export const firebaseProjectId = "buildmetric-cc25e";

export function getFirebaseConfiguration() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim();
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim();
  const configured = Boolean(apiKey && authDomain && projectId && appId && projectId === firebaseProjectId);
  return { apiKey, authDomain, projectId, appId, configured };
}

export function getFirebaseClient(): { app: FirebaseApp; auth: Auth; functions: Functions } | null {
  const config = getFirebaseConfiguration();
  if (!config.configured) return null;
  const app = getApps()[0] ?? initializeApp({
    apiKey: config.apiKey,
    authDomain: config.authDomain,
    projectId: config.projectId,
    appId: config.appId,
  });
  return { app, auth: getAuth(app), functions: getFunctions(app, "us-central1") };
}
