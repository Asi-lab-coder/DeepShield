export interface UserProgress {
  courseId: string;
  completedLessons: string[];
  startedAt: Date;
  completedAt?: Date;
}

export interface Certificate {
  certificateNumber: string;
  courseId: string;
  courseName: string;
  userName: string;
  issuedAt: Date;
  verificationHash: string;
}

const PROGRESS_KEY = 'deepshield_course_progress';
const CERTIFICATES_KEY = 'deepshield_certificates';

export const getUserProgress = (userId: string, courseId: string): UserProgress | null => {
  const allProgress = localStorage.getItem(`${PROGRESS_KEY}_${userId}`);
  if (!allProgress) return null;

  const progressData = JSON.parse(allProgress);
  const courseProgress = progressData[courseId];

  if (!courseProgress) return null;

  return {
    ...courseProgress,
    startedAt: new Date(courseProgress.startedAt),
    completedAt: courseProgress.completedAt ? new Date(courseProgress.completedAt) : undefined
  };
};

export const saveUserProgress = (userId: string, courseId: string, progress: UserProgress): void => {
  const allProgress = localStorage.getItem(`${PROGRESS_KEY}_${userId}`);
  const progressData = allProgress ? JSON.parse(allProgress) : {};

  progressData[courseId] = progress;
  localStorage.setItem(`${PROGRESS_KEY}_${userId}`, JSON.stringify(progressData));
};

export const markLessonComplete = (userId: string, courseId: string, lessonId: string): void => {
  let progress = getUserProgress(userId, courseId);

  if (!progress) {
    progress = {
      courseId,
      completedLessons: [],
      startedAt: new Date()
    };
  }

  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }

  saveUserProgress(userId, courseId, progress);
};

export const isCourseComplete = (userId: string, courseId: string, totalLessons: number): boolean => {
  const progress = getUserProgress(userId, courseId);
  return progress ? progress.completedLessons.length >= totalLessons : false;
};

export const completeCourse = (userId: string, courseId: string): void => {
  const progress = getUserProgress(userId, courseId);
  if (progress) {
    progress.completedAt = new Date();
    saveUserProgress(userId, courseId, progress);
  }
};

export const issueCertificate = (userId: string, certificate: Certificate): void => {
  const allCertificates = localStorage.getItem(`${CERTIFICATES_KEY}_${userId}`);
  const certificates = allCertificates ? JSON.parse(allCertificates) : [];

  certificates.push(certificate);
  localStorage.setItem(`${CERTIFICATES_KEY}_${userId}`, JSON.stringify(certificates));
};

export const getUserCertificates = (userId: string): Certificate[] => {
  const allCertificates = localStorage.getItem(`${CERTIFICATES_KEY}_${userId}`);
  if (!allCertificates) return [];

  const certificates = JSON.parse(allCertificates);
  return certificates.map((cert: any) => ({
    ...cert,
    issuedAt: new Date(cert.issuedAt)
  }));
};

export const getCertificateByCourseId = (userId: string, courseId: string): Certificate | null => {
  const certificates = getUserCertificates(userId);
  return certificates.find(cert => cert.courseId === courseId) || null;
};
