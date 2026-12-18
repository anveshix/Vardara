import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { IssuedCertificateRecord } from '../types/curriculum';
import type { CourseProgressData } from './courseProgress';

function sanitizeId(raw: string, fallback = 'default'): string {
  const cleaned = (raw || '').replace(/[^a-zA-Z0-9_\-]/g, '-').replace(/-+/g, '-').slice(0, 128);
  return cleaned || fallback;
}

function sanitizeBoundedIntArray(arr: number[]): number[] {
  const unique = Array.from(new Set(arr.filter((n) => Number.isInteger(n) && n >= 1 && n <= 100)));
  return unique.sort((a, b) => a - b).slice(0, 50);
}

function sanitizeScoresMap(scores: Record<number, number>): Record<string, number> {
  const out: Record<string, number> = {};
  const entries = Object.entries(scores || {}).slice(0, 50);
  for (const [k, v] of entries) {
    const num = Math.round(Number(v));
    if (!Number.isNaN(num) && num >= 0 && num <= 100) {
      out[String(k)] = num;
    }
  }
  return out;
}

function sanitizeResponsesMap(responses: Record<number, string>): Record<string, string> {
  const out: Record<string, string> = {};
  const entries = Object.entries(responses || {}).slice(0, 20);
  for (const [k, v] of entries) {
    if (typeof v === 'string') {
      out[String(k)] = v.slice(0, 4000);
    }
  }
  return out;
}

/** Small deterministic hash (FNV-1a, base36). Same input → same output, so a retried issue maps to the same document. */
function stableHash(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).toUpperCase();
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string' && val) return val;
  return new Date().toISOString();
}

export async function ensureUserProfile(user: User): Promise<void> {
  const uid = sanitizeId(user.uid);
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  const displayName = (user.displayName || 'Verdara Scholar').trim().slice(0, 120) || 'Verdara Scholar';
  const photoURL = (user.photoURL || '').trim().slice(0, 500);

  try {
    // One transaction = read-then-write is atomic. Two tabs signing in at once can no longer both
    // see "missing" and race a create against an update; re-running with the same input is a no-op.
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        const payload: Record<string, unknown> = {
          uid,
          displayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (photoURL) payload.photoURL = photoURL;
        tx.set(ref, payload);
        return;
      }

      const existing = snap.data();
      const needsUpdate =
        existing.displayName !== displayName || (photoURL && existing.photoURL !== photoURL);

      if (needsUpdate) {
        const patch: Record<string, unknown> = {
          displayName,
          updatedAt: serverTimestamp(),
        };
        if (photoURL) patch.photoURL = photoURL;
        tx.update(ref, patch);
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCloudCourseProgress(
  uid: string,
  courseId: string
): Promise<CourseProgressData | null> {
  const safeUid = sanitizeId(uid);
  const safeCourseId = sanitizeId(courseId, 'verdara-course');
  const path = `users/${safeUid}/progress/${safeCourseId}`;

  try {
    const snap = await getDoc(doc(db, 'users', safeUid, 'progress', safeCourseId));
    if (!snap.exists()) return null;
    const data = snap.data();
    const parsedScores: Record<number, number> = {};
    if (data.scores && typeof data.scores === 'object') {
      for (const [k, v] of Object.entries(data.scores)) {
        const numKey = Number(k);
        const numVal = Number(v);
        if (!Number.isNaN(numKey) && !Number.isNaN(numVal)) {
          parsedScores[numKey] = numVal;
        }
      }
    }

    return {
      courseId: safeCourseId,
      completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
      quizPassedLessons: Array.isArray(data.quizPassedLessons) ? data.quizPassedLessons : [],
      scores: parsedScores,
      activeLessonId: typeof data.activeLessonId === 'number' ? data.activeLessonId : 1,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudCourseProgress(
  uid: string,
  progress: CourseProgressData
): Promise<void> {
  const safeUid = sanitizeId(uid);
  const safeCourseId = sanitizeId(progress.courseId, 'verdara-course');
  const path = `users/${safeUid}/progress/${safeCourseId}`;
  const ref = doc(db, 'users', safeUid, 'progress', safeCourseId);

  const completedLessons = sanitizeBoundedIntArray(progress.completedLessons);
  const quizPassedLessons = sanitizeBoundedIntArray(progress.quizPassedLessons);
  const scores = sanitizeScoresMap(progress.scores);
  const activeLessonId = Math.max(1, Math.min(100, Math.round(progress.activeLessonId || 1)));

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          userId: safeUid,
          courseId: safeCourseId,
          completedLessons,
          quizPassedLessons,
          scores,
          activeLessonId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(ref, {
          completedLessons,
          quizPassedLessons,
          scores,
          activeLessonId,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCloudWorksheetDraft(
  uid: string,
  draftId: string
): Promise<Record<number, string> | null> {
  const safeUid = sanitizeId(uid);
  const safeDraftId = sanitizeId(draftId, 'default');
  const path = `users/${safeUid}/worksheetDrafts/${safeDraftId}`;

  try {
    const snap = await getDoc(doc(db, 'users', safeUid, 'worksheetDrafts', safeDraftId));
    if (!snap.exists()) return null;
    const data = snap.data();
    const out: Record<number, string> = {};
    if (data.responses && typeof data.responses === 'object') {
      for (const [k, v] of Object.entries(data.responses)) {
        const numKey = Number(k);
        if (!Number.isNaN(numKey) && typeof v === 'string') {
          out[numKey] = v;
        }
      }
    }
    return out;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudWorksheetDraft(
  uid: string,
  draftId: string,
  topic: string,
  responses: Record<number, string>
): Promise<void> {
  const safeUid = sanitizeId(uid);
  const safeDraftId = sanitizeId(draftId, 'default');
  const safeTopic = (topic || 'Mastery Worksheet').trim().slice(0, 200) || 'Mastery Worksheet';
  const safeResponses = sanitizeResponsesMap(responses);
  const path = `users/${safeUid}/worksheetDrafts/${safeDraftId}`;
  const ref = doc(db, 'users', safeUid, 'worksheetDrafts', safeDraftId);

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        tx.set(ref, {
          userId: safeUid,
          draftId: safeDraftId,
          topic: safeTopic,
          responses: safeResponses,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.update(ref, {
          topic: safeTopic,
          responses: safeResponses,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function issueOrFetchCloudCertificate(
  uid: string,
  localRecord: IssuedCertificateRecord
): Promise<IssuedCertificateRecord> {
  const safeUid = sanitizeId(uid);
  const safeCourseId = sanitizeId(localRecord.courseId, 'verdara-course');
  const certsCollection = collection(db, 'certificates');

  try {
    const existingQuery = query(
      certsCollection,
      where('userId', '==', safeUid),
      where('courseId', '==', safeCourseId),
      limit(1)
    );
    const existingSnap = await getDocs(existingQuery);
    if (!existingSnap.empty) {
      const d = existingSnap.docs[0].data();
      return {
        certId: d.certId,
        courseId: d.courseId,
        courseTitle: d.courseTitle,
        category: d.category,
        level: d.level,
        icon: d.icon,
        studentName: d.studentName,
        scorePercentage: d.scorePercentage,
        issuedAt: timestampToIso(d.issuedAt),
      };
    }

    const certId = localRecord.certId.startsWith('VD-CERT-')
      ? localRecord.certId.replace(/[^A-Z0-9_\-]/g, '').slice(0, 64)
      : `VD-CERT-${safeCourseId.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'COURSE'}-${stableHash(`${safeUid}:${safeCourseId}`)}`;

    const certRef = doc(db, 'certificates', certId);
    const scorePercentage = Math.max(50, Math.min(100, Math.round(localRecord.scorePercentage || 90)));

    // Atomic "create if absent": a double-click or retry issues exactly one certificate per (learner, course).
    const alreadyIssued = await runTransaction(db, async (tx) => {
      const snap = await tx.get(certRef);
      if (snap.exists()) return snap.data();
      tx.set(certRef, {
        certId,
        userId: safeUid,
        courseId: safeCourseId,
        courseTitle: (localRecord.courseTitle || 'Verdara Academy Course').trim().slice(0, 200),
        category: (localRecord.category || 'Professional Development').trim().slice(0, 120),
        level: (localRecord.level || 'Sprout').trim().slice(0, 40),
        icon: (localRecord.icon || '🎓').slice(0, 16),
        studentName: (localRecord.studentName || 'Verdara Scholar').trim().slice(0, 120),
        scorePercentage,
        issuedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return null;
    });
    if (alreadyIssued) {
      return {
        certId: alreadyIssued.certId,
        courseId: alreadyIssued.courseId,
        courseTitle: alreadyIssued.courseTitle,
        category: alreadyIssued.category,
        level: alreadyIssued.level,
        icon: alreadyIssued.icon,
        studentName: alreadyIssued.studentName,
        scorePercentage: alreadyIssued.scorePercentage,
        issuedAt: timestampToIso(alreadyIssued.issuedAt),
      };
    }

    return {
      ...localRecord,
      certId,
      courseId: safeCourseId,
      scorePercentage,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `certificates/${localRecord.certId}`);
  }
}

export async function updateCloudCertificateName(
  certId: string,
  studentName: string
): Promise<void> {
  const cleanName = studentName.trim().slice(0, 120);
  if (!cleanName) return;
  const path = `certificates/${certId}`;
  try {
    await updateDoc(doc(db, 'certificates', certId), {
      studentName: cleanName,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function verifyCloudCertificate(
  certId: string
): Promise<IssuedCertificateRecord | null> {
  if (!/^VD-CERT-[A-Z0-9_\-]+$/.test(certId)) return null;
  const path = `certificates/${certId}`;
  try {
    const snap = await getDoc(doc(db, 'certificates', certId));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      certId: d.certId,
      courseId: d.courseId,
      courseTitle: d.courseTitle,
      category: d.category,
      level: d.level,
      icon: d.icon,
      studentName: d.studentName,
      scorePercentage: d.scorePercentage,
      issuedAt: timestampToIso(d.issuedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function listUserCertificates(uid: string): Promise<IssuedCertificateRecord[]> {
  const safeUid = sanitizeId(uid);
  try {
    const q = query(
      collection(db, 'certificates'),
      where('userId', '==', safeUid),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        certId: d.certId,
        courseId: d.courseId,
        courseTitle: d.courseTitle,
        category: d.category,
        level: d.level,
        icon: d.icon,
        studentName: d.studentName,
        scorePercentage: d.scorePercentage,
        issuedAt: timestampToIso(d.issuedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'certificates');
  }
}
