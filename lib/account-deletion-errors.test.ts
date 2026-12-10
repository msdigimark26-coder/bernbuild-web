import { describe, expect, it } from "vitest";
import { mapBackendDetail, mapDeletionError, type DeletionErrorText } from "./account-deletion-errors";

const text: DeletionErrorText = {
  unauthenticated: "Sign in",
  invalidArgument: "Invalid",
  failedPrecondition: "Not allowed",
  aborted: "Interrupted",
  permissionDenied: "Denied",
  resourceExhausted: "Later",
  notFound: "Not found",
  internal: "Internal",
  temporaryFailure: "Temporary",
  recentLogin: "Recent login",
  ownership: "Ownership",
  superAdmin: "Super admin",
  alreadyInProgress: "In progress",
  recoveryExpired: "Expired",
};

describe("account deletion backend errors", () => {
  it("maps callable error codes", () => {
    expect(mapDeletionError("UNAUTHENTICATED", text)).toBe("Sign in");
    expect(mapDeletionError("FAILED_PRECONDITION", text)).toBe("Not allowed");
  });

  it("maps recent-login detail before generic codes", () => {
    expect(mapBackendDetail("FAILED_PRECONDITION", "requires-recent-login", text)).toBe("Recent login");
  });

  it("maps ownership and recovery details", () => {
    expect(mapBackendDetail("FAILED_PRECONDITION", "shared-project ownership transfer required", text)).toBe("Ownership");
    expect(mapBackendDetail("NOT_FOUND", "recovery token expired", text)).toBe("Expired");
  });
});
