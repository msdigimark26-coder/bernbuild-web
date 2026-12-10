export interface DeletionErrorText {
  unauthenticated: string;
  invalidArgument: string;
  failedPrecondition: string;
  aborted: string;
  permissionDenied: string;
  resourceExhausted: string;
  notFound: string;
  internal: string;
  temporaryFailure: string;
  recentLogin: string;
  ownership: string;
  superAdmin: string;
  alreadyInProgress: string;
  recoveryExpired: string;
}

export function mapDeletionError(code: string, t: DeletionErrorText): string {
  switch (code) {
    case "UNAUTHENTICATED":
      return t.unauthenticated;
    case "INVALID_ARGUMENT":
      return t.invalidArgument;
    case "FAILED_PRECONDITION":
      return t.failedPrecondition;
    case "ABORTED":
      return t.aborted;
    case "PERMISSION_DENIED":
      return t.permissionDenied;
    case "RESOURCE_EXHAUSTED":
      return t.resourceExhausted;
    case "NOT_FOUND":
      return t.notFound;
    case "INTERNAL":
      return t.internal;
    default:
      return t.temporaryFailure;
  }
}

export function mapBackendDetail(code: string, message: string, t: DeletionErrorText): string {
  const detail = message.toLowerCase();
  if (code === "requires-recent-login" || detail.includes("recent")) return t.recentLogin;
  if (detail.includes("ownership") || detail.includes("owner")) return t.ownership;
  if (detail.includes("super-admin") || detail.includes("super admin")) return t.superAdmin;
  if (detail.includes("already") && detail.includes("progress")) return t.alreadyInProgress;
  if (detail.includes("token") || detail.includes("expired") || detail.includes("invalid")) return t.recoveryExpired;
  return mapDeletionError(code, t);
}
