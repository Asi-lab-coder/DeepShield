export interface ReportData {
  reportId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  analysisDate: Date;
  isAuthentic: boolean;
  confidenceScore: number;
  identityRiskScore: number;
  analysisDetails: {
    [key: string]: number;
  };
  reportHash: string;
}

export const generateReportPDF = (data: ReportData): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 842;
  canvas.height = 1191;
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error('Canvas context not available');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const primaryColor = '#2563eb';
  const accentColor = '#06b6d4';
  const successColor = '#10b981';
  const dangerColor = '#ef4444';

  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  const gradient = ctx.createLinearGradient(0, 50, canvas.width, 50);
  gradient.addColorStop(0, primaryColor);
  gradient.addColorStop(1, accentColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(40, 40, canvas.width - 80, 120);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('DEEPSHIELD ANALYSIS REPORT', canvas.width / 2, 95);
  ctx.font = '16px Arial';
  ctx.fillText('AI-Powered Deepfake Detection Platform', canvas.width / 2, 130);

  let yPos = 200;

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('REPORT INFORMATION', 60, yPos);
  yPos += 10;
  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(60, yPos);
  ctx.lineTo(782, yPos);
  ctx.stroke();
  yPos += 30;

  ctx.font = '14px Arial';
  ctx.fillStyle = '#666666';

  const reportInfo = [
    ['Report ID:', data.reportId],
    ['File Name:', data.fileName],
    ['File Type:', data.fileType.toUpperCase()],
    ['File Size:', formatFileSize(data.fileSize)],
    ['Analysis Date:', data.analysisDate.toLocaleString()]
  ];

  reportInfo.forEach(([label, value]) => {
    ctx.fillStyle = '#666666';
    ctx.fillText(label, 80, yPos);
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(value, 250, yPos);
    ctx.font = '14px Arial';
    yPos += 25;
  });

  yPos += 20;

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px Arial';
  ctx.fillText('ANALYSIS RESULTS', 60, yPos);
  yPos += 10;
  ctx.beginPath();
  ctx.moveTo(60, yPos);
  ctx.lineTo(782, yPos);
  ctx.stroke();
  yPos += 30;

  const statusColor = data.isAuthentic ? successColor : dangerColor;
  ctx.fillStyle = statusColor;
  ctx.fillRect(60, yPos - 20, 722, 60);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px Arial';
  ctx.fillText(data.isAuthentic ? 'AUTHENTIC CONTENT' : 'DEEPFAKE DETECTED', 80, yPos + 5);
  ctx.font = '14px Arial';
  ctx.fillText(`Confidence: ${data.confidenceScore.toFixed(2)}%`, 80, yPos + 30);

  yPos += 80;

  ctx.fillStyle = '#666666';
  ctx.font = '14px Arial';
  ctx.fillText('Identity Risk Score:', 80, yPos);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 14px Arial';
  ctx.fillText(`${data.identityRiskScore.toFixed(2)}/100`, 250, yPos);
  yPos += 25;

  ctx.fillStyle = '#666666';
  ctx.font = '14px Arial';
  ctx.fillText('Risk Level:', 80, yPos);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 14px Arial';
  ctx.fillText(getRiskLevel(data.identityRiskScore), 250, yPos);
  yPos += 35;

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px Arial';
  ctx.fillText('TECHNICAL ANALYSIS', 60, yPos);
  yPos += 10;
  ctx.beginPath();
  ctx.moveTo(60, yPos);
  ctx.lineTo(782, yPos);
  ctx.stroke();
  yPos += 30;

  Object.entries(data.analysisDetails).forEach(([key, value]) => {
    const label = key
      .replace(/([A-Z])/g, ' $1')
      .trim()
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    ctx.fillStyle = '#666666';
    ctx.font = '13px Arial';
    ctx.fillText(label, 80, yPos);

    const barWidth = 300;
    const barHeight = 15;
    const barX = 350;

    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(barX, yPos - 12, barWidth, barHeight);

    const fillWidth = (value / 100) * barWidth;
    const barGradient = ctx.createLinearGradient(barX, 0, barX + fillWidth, 0);
    barGradient.addColorStop(0, primaryColor);
    barGradient.addColorStop(1, accentColor);
    ctx.fillStyle = barGradient;
    ctx.fillRect(barX, yPos - 12, fillWidth, barHeight);

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 13px Arial';
    ctx.fillText(`${value.toFixed(1)}%`, barX + barWidth + 10, yPos);

    yPos += 30;
  });

  yPos += 20;

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px Arial';
  ctx.fillText('RECOMMENDATIONS', 60, yPos);
  yPos += 10;
  ctx.beginPath();
  ctx.moveTo(60, yPos);
  ctx.lineTo(782, yPos);
  ctx.stroke();
  yPos += 30;

  ctx.font = '13px Arial';
  const recommendations = data.isAuthentic ? [
    'Content appears to be authentic',
    'No significant deepfake markers detected',
    'Safe to share and use as evidence',
    'Recommended for public distribution'
  ] : [
    'Deepfake content detected - DO NOT SHARE',
    'Report to platform administrators',
    'Consider legal action if targeted',
    'Collect additional evidence',
    'Contact law enforcement if necessary'
  ];

  recommendations.forEach(rec => {
    const bullet = data.isAuthentic ? '\u2713' : '\u26A0';
    ctx.fillStyle = data.isAuthentic ? successColor : dangerColor;
    ctx.fillText(bullet, 80, yPos);
    ctx.fillStyle = '#333333';
    ctx.fillText(rec, 105, yPos);
    yPos += 25;
  });

  yPos += 20;

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px Arial';
  ctx.fillText('VERIFICATION', 60, yPos);
  yPos += 10;
  ctx.beginPath();
  ctx.moveTo(60, yPos);
  ctx.lineTo(782, yPos);
  ctx.stroke();
  yPos += 30;

  ctx.fillStyle = '#666666';
  ctx.font = '12px Arial';
  ctx.fillText('Report Hash:', 80, yPos);
  ctx.fillStyle = '#000000';
  ctx.font = '11px Courier';
  ctx.fillText(data.reportHash, 80, yPos + 18);
  yPos += 45;

  ctx.fillStyle = '#666666';
  ctx.font = '12px Arial';
  ctx.fillText('Verify Online:', 80, yPos);
  ctx.fillStyle = primaryColor;
  ctx.fillText(`https://deepshield.app/verify/${data.reportId}`, 80, yPos + 18);

  ctx.fillStyle = '#f3f4f6';
  ctx.fillRect(40, canvas.height - 100, canvas.width - 80, 60);
  ctx.fillStyle = '#666666';
  ctx.font = '11px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('This report is generated by DeepShield AI Platform using state-of-the-art deepfake detection algorithms.', canvas.width / 2, canvas.height - 70);
  ctx.fillText('For questions or support, contact: support@deepshield.app', canvas.width / 2, canvas.height - 50);
  ctx.fillText(`© ${new Date().getFullYear()} DeepShield. All rights reserved.`, canvas.width / 2, canvas.height - 30);

  return canvas;
};

export const downloadReport = (canvas: HTMLCanvasElement, reportId: string) => {
  canvas.toBlob((blob) => {
    if (!blob) {
      console.error('Failed to generate PDF blob');
      return;
    }

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DeepShield_Report_${reportId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }, 'image/png', 1.0);
};

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function getRiskLevel(score: number): string {
  if (score >= 75) return 'HIGH';
  if (score >= 50) return 'MEDIUM';
  if (score >= 25) return 'LOW';
  return 'MINIMAL';
}
