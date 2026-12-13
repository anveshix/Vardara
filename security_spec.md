# Verdara Firestore Security Specification

## 1. Data Invariants
1. **Owner Isolation**: `/users/{userId}`, `/users/{userId}/progress/{courseId}`, and `/users/{userId}/worksheetDrafts/{draftId}` are strictly accessible only to the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. **Master Gate Relational Integrity**: Subcollections under `/users/{userId}` require the parent `/users/{userId}` profile document to exist on create/update.
3. **Credential Integrity**: A document in `/certificates/{certId}` can only be created by a verified owner whose `/users/{uid}/progress/{courseId}` document exists and contains at least one passed quiz (`quizPassedLessons.size() >= 1`), with `scorePercentage` between `50` and `100`.
4. **Immutability & Anti-Tampering**: Once issued, a certificate cannot be deleted (`allow delete: if false`), and only `studentName` and `updatedAt` may be updated by the owner (`certId`, `userId`, `courseId`, `courseTitle`, `scorePercentage`, `issuedAt` are immortal).
5. **Public Verification Without Scraping**: `/certificates/{certId}` allows single-document `get` by valid `certId` for public QR verification at `/verify/:certId`, while `list` is strictly restricted to `resource.data.userId == request.auth.uid`.
6. **Temporal Integrity**: All `createdAt`, `issuedAt`, and `updatedAt` fields must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Cross-user profile read**: User B attempts `get /users/userA`.
2. **Shadow field on profile create**: User A creates `/users/userA` with extra field `isAdmin: true`.
3. **Unverified email write**: User with `email_verified: false` attempts to write `/users/userA`.
4. **Orphaned progress write**: User A writes `/users/userA/progress/course-1` before `/users/userA` exists.
5. **ID poisoning**: User A attempts to write `/users/userA/progress/../../evil$id`.
6. **Unbounded array DoS**: User A writes `completedLessons` with 51+ entries.
7. **Client-forged timestamp**: User A submits `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()`.
8. **Cross-user progress list**: User B queries `list /users/userA/progress`.
9. **Forged certificate without passing quiz**: User A creates `/certificates/VD-CERT-FAKE-123456` for a course with no passed quiz record.
10. **Certificate score tampering**: User A updates `/certificates/VD-CERT-LEAD-123456` attempting to change `scorePercentage` from 75 to 100.
11. **Certificate deletion**: User A attempts to delete an issued certificate.
12. **Certificate collection scraping**: Unauthenticated user or User B runs `list /certificates` without scoping to their own `userId`.
