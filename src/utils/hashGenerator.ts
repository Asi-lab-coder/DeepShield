export const generateHash = (input: string): string => {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(16, '0');
};

export const generateReportHash = (data: {
  fileName: string;
  timestamp: string;
  userId: string;
}): string => {
  const input = `${data.fileName}-${data.timestamp}-${data.userId}`;
  return generateHash(input);
};

export const generateCertificateNumber = (userId: string, courseId: string): string => {
  const timestamp = Date.now().toString();
  const input = `${userId}-${courseId}-${timestamp}`;
  const hash = generateHash(input);
  return `DS-${hash.substring(0, 4)}-${hash.substring(4, 8)}-${hash.substring(8, 12)}`.toUpperCase();
};
