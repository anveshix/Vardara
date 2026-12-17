// Course Progression, Sequential Lock & Issued Certificate Registry
import type { IssuedCertificateRecord } from '../types/curriculum';

export interface LessonProgressState {
  completedLessons: number[];
  quizScores: Record<number, number>;
  unlockedMaxLevel: number;
  customGrowthImage: string | null;
}

export interface LessonStatus {
  lessonId: number;
  completed: boolean;
  quizPassed: boolean;
  quizScore: number;
}

export interface CourseProgressData {
  courseId: string;
  completedLessons: number[];
  quizPassedLessons: number[];
  scores: Record<number, number>;
  activeLessonId: number;
}

const STORAGE_KEY = 'verdara_course_progress_v1';
const LEGACY_STORAGE_KEY = 'mindsprout_course_progress_v1';
const CERT_STORAGE_KEY = 'verdara_issued_certificates_v1';

export function getAllProgress(): Record<string, CourseProgressData> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!localStorage.getItem(STORAGE_KEY) && localStorage.getItem(LEGACY_STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, raw);
    }
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    console.error('Failed to parse course progress:', e);
    return {};
  }
}

export function getCourseProgress(courseId: string): CourseProgressData {
  const all = getAllProgress();
  if (all[courseId]) {
    return all[courseId];
  }

  return {
    courseId,
    completedLessons: [],
    quizPassedLessons: [],
    scores: {},
    activeLessonId: 1,
  };
}

export function saveCourseProgress(progress: CourseProgressData): void {
  try {
    const all = getAllProgress();
    all[progress.courseId] = progress;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch (e) {
    console.error('Failed to save course progress:', e);
  }
}

export function isLessonUnlocked(courseId: string, lessonId: number): boolean {
  if (lessonId <= 1) return true;
  const progress = getCourseProgress(courseId);

  const prevLessonId = lessonId - 1;
  const prevCompleted = progress.completedLessons.includes(prevLessonId);
  const prevQuizPassed = progress.quizPassedLessons.includes(prevLessonId);

  return prevCompleted && prevQuizPassed;
}

export function markLessonQuizPassed(
  courseId: string,
  lessonId: number,
  scorePercentage: number,
  totalLessons = Number.POSITIVE_INFINITY
): CourseProgressData {
  const progress = getCourseProgress(courseId);

  if (!progress.quizPassedLessons.includes(lessonId)) {
    progress.quizPassedLessons.push(lessonId);
  }
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  progress.scores[lessonId] = Math.max(progress.scores[lessonId] || 0, scorePercentage);
  progress.activeLessonId = Math.min(lessonId + 1, totalLessons);

  saveCourseProgress(progress);
  return progress;
}

export function markLessonCompleted(courseId: string, lessonId: number): CourseProgressData {
  const progress = getCourseProgress(courseId);

  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }

  saveCourseProgress(progress);
  return progress;
}

// ---- Issued Certificates Registry ----

function getAllCertificates(): Record<string, IssuedCertificateRecord> {
  try {
    const raw = localStorage.getItem(CERT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveAllCertificates(certs: Record<string, IssuedCertificateRecord>): void {
  try {
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certs));
  } catch (e) {
    console.error('Failed to save certificate record:', e);
  }
}

function generateDeterministicSuffix(seed: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
}

export function getOrIssueCertificate(params: {
  courseId: string;
  courseTitle: string;
  category: string;
  level: string;
  icon: string;
  studentName: string;
  scorePercentage: number;
}): IssuedCertificateRecord {
  const certs = getAllCertificates();
  const existing = Object.values(certs).find((c) => c.courseId === params.courseId);

  if (existing) {
    const updated: IssuedCertificateRecord = {
      ...existing,
      studentName: params.studentName.trim() || existing.studentName,
      scorePercentage: Math.max(existing.scorePercentage, params.scorePercentage),
    };
    certs[updated.certId] = updated;
    saveAllCertificates(certs);
    return updated;
  }

  const slugPrefix = (params.courseId || 'COURSE')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 8) || 'COURSE';
  const issuedAt = new Date().toISOString();
  const suffix = generateDeterministicSuffix(`${params.courseId}-${issuedAt}`);
  const certId = `VD-CERT-${slugPrefix}-${suffix}`;

  const record: IssuedCertificateRecord = {
    certId,
    courseId: params.courseId,
    courseTitle: params.courseTitle,
    category: params.category,
    level: params.level,
    icon: params.icon,
    studentName: params.studentName.trim() || 'Verdara Scholar',
    scorePercentage: params.scorePercentage,
    issuedAt,
  };

  certs[certId] = record;
  saveAllCertificates(certs);
  return record;
}

export function updateCertificateStudentName(certId: string, studentName: string): void {
  const certs = getAllCertificates();
  if (!certs[certId]) return;
  certs[certId] = {
    ...certs[certId],
    studentName: studentName.trim() || 'Verdara Scholar',
  };
  saveAllCertificates(certs);
}

export function getCertificateById(certId: string): IssuedCertificateRecord | null {
  const certs = getAllCertificates();
  return certs[certId] || null;
}
