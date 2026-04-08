import React, { useEffect, useState } from 'react';
import { Download, Share2, ExternalLink } from 'lucide-react';
import { generateCertificate, downloadCertificate, CertificateData } from '../utils/generateCertificate';

interface CertificatePreviewProps {
  certificateData: CertificateData;
  onClose: () => void;
}

const CertificatePreview: React.FC<CertificatePreviewProps> = ({ certificateData, onClose }) => {
  const [imageData, setImageData] = useState<string>('');

  useEffect(() => {
    const certImage = generateCertificate(certificateData);
    setImageData(certImage);
  }, [certificateData]);

  const handleDownload = () => {
    downloadCertificate(
      imageData,
      `DeepShield_Certificate_${certificateData.certificateNumber}`
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const blob = await (await fetch(imageData)).blob();
        const file = new File([blob], 'certificate.png', { type: 'image/png' });
        await navigator.share({
          title: 'DeepShield Certificate',
          text: `I completed ${certificateData.courseName} on DeepShield!`,
          files: [file],
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Sharing not supported on this browser');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Your Certificate
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="mb-6 border-4 border-gray-200 rounded-xl overflow-hidden">
            {imageData && (
              <img
                src={imageData}
                alt="Certificate"
                className="w-full h-auto"
              />
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <button
              onClick={handleDownload}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform flex items-center justify-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Download
            </button>
            <button
              onClick={handleShare}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform flex items-center justify-center"
            >
              <Share2 className="h-5 w-5 mr-2" />
              Share
            </button>
            <button
              onClick={() => window.open(`/verify-certificate/${certificateData.certificateNumber}`, '_blank')}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl hover:scale-105 transition-transform flex items-center justify-center"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              Verify Online
            </button>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
            <h3 className="font-bold text-gray-800 mb-4">Certificate Details</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Certificate Number:</p>
                <p className="font-semibold">{certificateData.certificateNumber}</p>
              </div>
              <div>
                <p className="text-gray-600">Issued Date:</p>
                <p className="font-semibold">
                  {certificateData.completionDate.toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Recipient:</p>
                <p className="font-semibold">{certificateData.userName}</p>
              </div>
              <div>
                <p className="text-gray-600">Course:</p>
                <p className="font-semibold">{certificateData.courseName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;
