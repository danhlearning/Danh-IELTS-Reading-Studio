# Security Specification — IELTS Reading Quest

## 1. Data Invariants
1. **Single-Owner Private Progress**: A `/users/{userId}` document can only be created, read (`get`), updated, or deleted by the authenticated user whose `request.auth.uid == userId` AND whose email is verified (`request.auth.token.email_verified == true`).
2. **No Directory Enumeration**: `allow list` on `/users` is unconditionally `false`. No user can enumerate other learners.
3. **Zero PII Storage**: Email addresses, phone numbers, and street addresses are never written to Firestore; Google profile email/avatar are read transiently from Firebase Auth in memory.
4. **Immutable Ownership & Creation Time**: `ownerId` must equal `request.auth.uid` on create and remain strictly immutable on update. `createdAt` must equal `request.time` on create and remain immutable on update. `updatedAt` must equal `request.time` on both create and update.
5. **Bounded Volumes & Strict Schema**: Every string has an explicit `.size()` bound, every ID matches `^[a-zA-Z0-9_\-]+$`, every list has a hard `.size()` cap (`completedStages <= 32`, `keywords <= 200`, `savedVocab <= 500`), every map has a key-count bound, and shadow/ghost fields are rejected via `hasAll` + `hasOnly` and `affectedKeys().hasOnly(...)`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Rejected)
1. **Unauthenticated Read/Write**: `request.auth == null` reading or writing `/users/uid123`.
2. **Unverified Email Spoof**: Authenticated user with `email_verified: false` writing `/users/uid123`.
3. **Cross-User Read (IDOR)**: User A (`uidA`) calling `get` on `/users/uidB`.
4. **Collection Scrape**: User A calling `list` on `/users`.
5. **Owner Spoofing on Create**: User A creating `/users/uidA` with `ownerId: "uidB"`.
6. **Shadow / Ghost Field Injection**: User A adding `isAdmin: true` or `role: "superadmin"` on create or update.
7. **Immutable Field Tampering**: User A attempting to alter `ownerId` or `createdAt` during an `update`.
8. **Client Timestamp Forgery**: User A sending a backdated `createdAt` or `updatedAt` != `request.time`.
9. **ID Poisoning**: Document ID containing invalid characters (`../admin`, spaces, or >128 chars).
10. **Enum / Type Poisoning**: Updating `theme` to `"neon"`, `bandGoal` to `"10.0"`, or `passageFontSize` to `999`.
11. **Denial-of-Wallet Array Flood**: Sending `completedStages` with 100 entries or `savedVocab` with 1000 entries.
12. **Malformed Date / String Overflow**: Sending `lastDate: "not-a-date"` or `displayName` > 120 chars.
