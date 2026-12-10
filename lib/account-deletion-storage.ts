"use client";

export type RecoveryCredentials = { jobId: string; recoveryToken: string };

const DB_NAME = "bernbuild-account-deletion";
const STORE_NAME = "recovery";
const RECORD_KEY = "credentials";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unsupported"));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB open failed"));
  });
}

async function getRecord(): Promise<{ ciphertext: ArrayBuffer; iv: Uint8Array<ArrayBuffer>; key: CryptoKey } | null> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(RECORD_KEY);
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB read failed"));
  });
}

export async function saveRecoveryCredentials(credentials: RecoveryCredentials): Promise<void> {
  if (!globalThis.crypto?.subtle) throw new Error("Web Crypto unsupported");
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const ivBuffer = crypto.getRandomValues(new Uint8Array(12)).buffer as ArrayBuffer;
  const iv = new Uint8Array(ivBuffer);
  const plaintext = new TextEncoder().encode(JSON.stringify(credentials));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext);
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put({ ciphertext, iv, key }, RECORD_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB write failed"));
  });
}

export async function loadRecoveryCredentials(): Promise<RecoveryCredentials | null> {
  if (!globalThis.crypto?.subtle) throw new Error("Web Crypto unsupported");
  const record = await getRecord();
  if (!record) return null;
  const iv = new Uint8Array(record.iv.buffer.slice(record.iv.byteOffset, record.iv.byteOffset + record.iv.byteLength));
  const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, record.key, record.ciphertext);
  const parsed = JSON.parse(new TextDecoder().decode(plaintext)) as Partial<RecoveryCredentials>;
  if (typeof parsed.jobId !== "string" || typeof parsed.recoveryToken !== "string") return null;
  return { jobId: parsed.jobId, recoveryToken: parsed.recoveryToken };
}

export async function clearRecoveryCredentials(): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(RECORD_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB delete failed"));
  });
}
