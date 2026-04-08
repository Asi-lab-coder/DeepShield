export interface CertificateData {
  userName: string;
  courseName: string;
  completionDate: Date;
  certificateNumber: string;
  verificationHash: string;
}

export const generateCertificate = (data: CertificateData): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
  gradient.addColorStop(0, '#2563eb');
  gradient.addColorStop(0.5, '#06b6d4');
  gradient.addColorStop(1, '#ef4444');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 20;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

  ctx.strokeStyle = gradient;
  ctx.lineWidth = 2;
  ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

  ctx.fillStyle = gradient;
  ctx.font = 'bold 60px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);

  ctx.fillStyle = '#666';
  ctx.font = '24px Arial';
  ctx.fillText('This is to certify that', canvas.width / 2, 250);

  ctx.fillStyle = '#000';
  ctx.font = 'bold 48px Arial';
  ctx.fillText(data.userName, canvas.width / 2, 330);

  ctx.fillStyle = '#666';
  ctx.font = '24px Arial';
  ctx.fillText('has successfully completed the course', canvas.width / 2, 400);

  ctx.fillStyle = '#2563eb';
  ctx.font = 'bold 36px Arial';
  ctx.fillText(data.courseName, canvas.width / 2, 470);

  ctx.fillStyle = '#666';
  ctx.font = '20px Arial';
  ctx.fillText(
    `Completed on ${data.completionDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })}`,
    canvas.width / 2,
    540
  );

  ctx.fillStyle = '#000';
  ctx.font = 'italic 16px Arial';
  ctx.fillText('DeepShield AI Security Platform', canvas.width / 2, 650);

  ctx.beginPath();
  ctx.moveTo(350, 700);
  ctx.lineTo(550, 700);
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#666';
  ctx.font = '14px Arial';
  ctx.fillText('Authorized Signature', 450, 720);

  ctx.font = '12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText(`Certificate No: ${data.certificateNumber}`, 80, 780);
  ctx.textAlign = 'right';
  ctx.fillText(`Verification: ${data.verificationHash.substring(0, 16)}...`, canvas.width - 80, 780);

  return canvas.toDataURL('image/png');
};

export const downloadCertificate = (imageData: string, fileName: string) => {
  const link = document.createElement('a');
  link.href = imageData;
  link.download = `${fileName}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateVerificationHash = (data: string): string => {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(16, '0');
};
