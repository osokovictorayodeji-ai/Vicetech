# SMARTSTUDY Security Specification

## Data Invariants
1. A user profile at `/users/{userId}` can only be created/read/updated by the matching authenticated `userId` (or a verified admin). Self-assigned `role: 'admin'` is strictly rejected during creation and update.
2. PII (`/users/{userId}/private/{docId}`) is strictly isolated to `request.auth.uid == userId` or a verified admin.
3. All student subcollections (`records`, `notes`, `assignments`, `flashcards`, `goals`, `timetable`) enforce strict owner scoping (`ownerId == request.auth.uid && userId == request.auth.uid`) and bounded string/array sizes.
4. `curriculumTopics` are readable by authenticated users and writable ONLY by verified admins.
5. `teacherHomework` is readable by authenticated users and writable ONLY by its owning `teacherId` or a verified admin.
6. Every document ID passes `isValidId()` (`^[a-zA-Z0-9_-]+$`, length <= 128).
7. Every create and update invokes its `isValid[Entity]()` helper to block shadow fields and type/value poisoning.
8. Admin check requires both email match (`osokovictorayodeji@gmail.com`) and `email_verified == true` (or membership in `/admins/{uid}`).

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Role Escalation**: Student registers `/users/u1` with `{ role: "admin" }`.
2. **Self-Promotion Update**: Student updates `/users/u1` changing `role` from `"student"` to `"admin"`.
3. **Shadow Field Injection**: Create `/users/u1` with extra ghost key `{ isVerified: true }`.
4. **Email Spoof**: Claim admin email with `email_verified: false`.
5. **Cross-Tenant PII Read**: User `u2` reads `/users/u1/private/info`.
6. **Cross-Tenant Record Write**: User `u2` creates `/users/u1/records/r1` with `ownerId: "u1"`.
7. **ID Poisoning**: Create `/users/u1/goals/` with 200-char ID or invalid chars (`../admin`).
8. **Value Poisoning**: Update goal `title` with a 50KB string or boolean.
9. **Unauthorized Curriculum Write**: Student attempts to create `/curriculumTopics/t1`.
10. **Homework Impersonation**: Student attempts to delete/update another teacher's `/teacherHomework/h1`.
11. **Unbounded Array**: Create `/users/u1` with 50 items in `strengths`.
12. **Blanket List Scraping**: Unauthenticated user tries to list `/users`.
