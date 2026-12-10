# Bern Build — F-01.4 Unified Implementation Specification

**Feature:** Privacy Policy + Account Deletion
**Reference:** F-01.2 Unified Architecture Design
**Validation:** F-01.3 Mobile/Firebase and Website/Cloudflare reports
**Status:** Planning specification — implementation not yet authorized

## 1. Approved decisions

| Area | Approved approach |
|---|---|
| Account deletion | One shared Firebase backend orchestrator |
| Mobile integration | Flutter calls shared backend |
| Website integration | Next.js portal calls shared backend |
| Website routes | `/delete-account`, `/ta/delete-account` |
| Billing records | Anonymize approved records |
| Audit records | Anonymize approved records |
| Support tickets | Anonymize; retain minimum necessary issue history |
| Local device data | Preserve |
| Google Drive backups | Preserve |
| Authentication | Firebase-authenticated user |
| Recent authentication | Required |
| Backend credentials | Firebase Functions only |
| Website hosting | Existing Cloudflare Workers/OpenNext architecture |

## 2. Shared backend architecture

Create a dedicated account-deletion module under `functions/`.

Proposed logical operations:

- `deleteUserAccount`: authenticate, verify recent login and initiate deletion.
- `getAccountDeletionStatus`: retrieve the authenticated user's deletion status.
- `finalizeAccountDeletion`: perform final Firebase Auth account deletion after cleanup verification.
- `onUserDeleted`: defensive cleanup trigger for externally deleted Auth accounts.

All operations must derive the UID from verified Firebase authentication context. A UID supplied by the client must never authorize deletion.

### Recommended reliability design

Use an idempotent, resumable deletion job rather than assuming every deletion can finish within one callable request.

Suggested stages:

1. `REQUESTED`
2. `IDENTITY_VERIFIED`
3. `CONFIRMED`
4. `ACCOUNT_WRITE_LOCKED`
5. `CLEANING_USER_DATA`
6. `CLEANING_STORAGE`
7. `ANONYMIZING_RETAINED_RECORDS`
8. `VERIFYING_CLEANUP`
9. `READY_TO_FINALIZE`
10. `COMPLETED`

Failures should record a safe internal stage, retry count and recovery state.

The mobile app and website must use the same job state model.

Before implementation, decide how clients will safely retrieve status and resume a job if their session expires.

### Critical consistency requirement

Once deletion starts, new user writes must not recreate records that have already been deleted.

Audit and enforce a deletion-pending guard across relevant Firestore write rules and other backend write operations. The guard must remain effective during retries.

## 3. Firestore deletion and anonymization

### Delete

- `users/{uid}`
- User projects and nested project collections.
- Estimates, preferences, settings and notifications.
- FCM tokens.
- `export_quota`.
- `ad_rewards`.
- User subscriptions under `users/{uid}/subscriptions`.
- User-owned Firebase Storage objects.
- Invitations and user-specific collaboration references.
- Shared-project memberships belonging to the departing user.

### Anonymize

- `purchases`
- `audit_entitlements`
- `support_tickets`

Anonymization must remove direct and indirect user-identifying references, not merely change one UID field.

For Google Play purchase records, preserve the anti-reuse behavior identified in F-01.3. Use an explicit anonymized sentinel rather than null, and update the RTDN webhook to acknowledge anonymized accounts without endless retries.

For support tickets:

- Remove direct user identifiers.
- Review email, names and free-text content.
- Review private notes and attachments.
- Retain only minimum necessary issue history.
- Apply access restrictions.
- Define a finite retention duration before publishing the final policy.

Do not assume token hashes are automatically anonymous.

## 4. Shared-project protection

Deleting one user's account must not delete independently owned projects belonging to other users.

The backend must distinguish:

- Projects owned by the departing user.
- Projects shared with the departing user.
- Projects owned by other users.
- Memberships and invitations associated with the departing user.

Define ownership transfer or deletion behavior for projects owned by the departing user before implementation.

## 5. Firebase and runtime compatibility

Before implementation:

- Validate the existing Firebase Functions SDK and Admin SDK versions.
- Assess supported Node.js runtime compatibility.
- Evaluate Node.js 22 compatibility.
- Check Gen 1 and Gen 2 trigger compatibility.
- Verify recursive Firestore deletion behavior.
- Validate Storage prefix cleanup.
- Verify Firebase Emulator Suite coverage.

Do not perform an unreviewed dependency upgrade as part of account-deletion implementation.

## 6. Flutter integration

Repository: `/Users/britto/Documents/BuildConstruction`

Reuse:

- `AccountDeletionCoordinator`
- `SecureAccountDeletionRecoveryStore`
- Existing recent-login and reauthentication behavior.
- Existing local encrypted vault preservation behavior.

Replace the client-owned privileged cloud-deletion process with the shared backend workflow.

Preserve:

- Local SQLite/JSON data.
- Existing encrypted local vaults and master key.
- Google Drive backups.
- English and Tamil localization.

Add clear progress, completion, retry and failure states.

## 7. Website integration

Repository: `/Users/britto/Documents/bernbuild-web-main`

Implement only after the repository owner establishes an approved backup/version-control baseline.

Required routes:

- `/delete-account`
- `/ta/delete-account`

Required functionality:

- Firebase Web SDK initialization.
- Email/Password and Google authentication, subject to provider verification.
- Session monitoring and reauthentication.
- Explicit deletion confirmation.
- Shared callable invocation.
- Deletion status and recovery states.
- English and Tamil localization.
- Privacy-policy links.
- Sitemap updates.
- Narrow CSP updates for the required Firebase hosts.

Never place Firebase Admin credentials, service-account keys or privileged deletion logic in the browser or Cloudflare public build variables.

## 8. Privacy policy

Update English and Tamil policies after implementation data mapping and legal review.

Disclose:

- Firebase Authentication.
- Cloud Firestore.
- Firebase Storage.
- Account-deletion procedure and URL.
- Billing-record anonymization.
- Audit-record retention.
- Support-ticket anonymization.
- Finite retention periods.
- Local device data preservation.
- Google Drive backup behavior.
- Recovery and contact procedure.

Do not publish invented legal entity information, contact details or retention periods.

## 9. Testing requirements

### Backend

- Authenticated and unauthenticated requests.
- Recent-login enforcement.
- Cross-account protection.
- Idempotent retries.
- Partial failure and recovery.
- Firestore recursive deletion.
- Storage cleanup.
- Purchase anonymization.
- RTDN handling of anonymized accounts.
- Support-ticket anonymization.
- Shared-project ownership protection.
- Deletion-pending write lock.
- Firebase Auth finalization.

### Flutter

- Deletion coordinator tests.
- Reauthentication and session-expiry tests.
- Recovery tests.
- Local vault preservation.
- Google Drive backup preservation.
- English and Tamil UI tests.

### Website

- English and Tamil route rendering.
- Authentication and provider reauthentication.
- Callable authorization.
- Recent-login behavior.
- Duplicate request handling.
- Partial failure and recovery.
- CSP and security-header verification.

### Environment

Use the Firebase Emulator Suite for destructive tests. Do not run destructive account-deletion tests against the production Firebase project.

## 10. Implementation sequence

1. F-01.4 approval and prerequisite closure.
2. F-01.5 backend deletion orchestrator.
3. F-01.6 backend and emulator verification.
4. F-01.7 Next.js account-deletion portal.
5. F-01.8 Flutter account-deletion integration.
6. F-01.9 English/Tamil privacy-policy updates.
7. F-01.10 end-to-end security verification.
8. F-01.11 controlled production deployment and compliance closure.

## 11. Outstanding release gates

The following must be resolved before implementation or publication:

- Confirm production website hostname, DNS and HTTPS.
- Confirm Firebase Web App registration and public configuration.
- Confirm enabled Firebase authentication providers.
- Define the support-ticket retention duration.
- Define the billing/audit retention duration.
- Approve shared-project ownership handling.
- Approve deletion failure and recovery semantics.
- Confirm whether App Check is required.
- Establish the website repository backup/version-control baseline.
- Recheck the mobile repository working-tree state.
- Validate Cloud Functions runtime compatibility.
- Confirm legal operator and deletion contact details.

**Final status:** F-01.3 validation reports received. F-01.4 architecture consolidated. No source modifications, Firebase changes or Cloudflare deployments authorized.
