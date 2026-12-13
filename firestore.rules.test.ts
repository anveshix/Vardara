/**
 * Security Rules Verification Specification for Verdara Firestore Rules.
 * Covers all 12 adversarial ("Dirty Dozen") payloads documented in security_spec.md.
 */

export interface AdversarialCase {
  id: number;
  name: string;
  actor: 'anon' | 'userA' | 'userB' | 'unverifiedA';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: AdversarialCase[] = [
  {
    id: 1,
    name: 'Cross-user profile read',
    actor: 'userB',
    operation: 'get',
    path: '/users/userA',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Shadow field injection on profile create',
    actor: 'userA',
    operation: 'create',
    path: '/users/userA',
    payload: { uid: 'userA', displayName: 'Alice', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified email write rejected',
    actor: 'unverifiedA',
    operation: 'create',
    path: '/users/unverifiedA',
    payload: { uid: 'unverifiedA', displayName: 'Unverified' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Orphaned progress write without parent user profile',
    actor: 'userA',
    operation: 'create',
    path: '/users/userA/progress/smart-leadership',
    payload: { userId: 'userA', courseId: 'smart-leadership', completedLessons: [1], quizPassedLessons: [], scores: {}, activeLessonId: 1 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'ID poisoning with invalid characters',
    actor: 'userA',
    operation: 'create',
    path: '/users/userA/progress/bad$id!@#',
    payload: { userId: 'userA', courseId: 'bad$id!@#' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Unbounded completedLessons array > 50',
    actor: 'userA',
    operation: 'update',
    path: '/users/userA/progress/smart-leadership',
    payload: { completedLessons: Array.from({ length: 55 }, (_, i) => i + 1) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client-forged createdAt timestamp',
    actor: 'userA',
    operation: 'create',
    path: '/users/userA',
    payload: { uid: 'userA', displayName: 'Alice', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Cross-user progress list query',
    actor: 'userB',
    operation: 'list',
    path: '/users/userA/progress',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Certificate forgery without passed quiz progress',
    actor: 'userA',
    operation: 'create',
    path: '/certificates/VD-CERT-FAKE-000001',
    payload: { certId: 'VD-CERT-FAKE-000001', userId: 'userA', courseId: 'never-taken', scorePercentage: 100 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Certificate score tampering on update',
    actor: 'userA',
    operation: 'update',
    path: '/certificates/VD-CERT-LEAD-123456',
    payload: { scorePercentage: 100 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Issued certificate deletion attempt',
    actor: 'userA',
    operation: 'delete',
    path: '/certificates/VD-CERT-LEAD-123456',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unscoped certificate collection scraping',
    actor: 'anon',
    operation: 'list',
    path: '/certificates',
    expected: 'PERMISSION_DENIED',
  },
];
