import React from 'react';
import { Download, Share2, AlertTriangle, CheckCircle } from 'lucide-react';
import { generateReportPDF, downloadReport, ReportData } from '../utils/generateReportPDF';

interface ReportPreviewProps {
  reportData: ReportData;
  onClose: () => void;
}

const ReportPreview: React.FC<ReportPreviewProps> = ({ reportData, onClose }) => {
  const handleDownload = () => {
    const content = generateReportPDF(reportData);
    downloadReport(content, reportData.reportId);
  };

  const handleShare = async () => {
    const shareText = `DeepShield Analysis Report\nFile: ${reportData.fileName}\nStatus: ${
      reportData.isAuthentic ? 'Authentic' : 'Deepfake Detected'
    }\nConfidence: ${reportData.confidenceScore.toFixed(2)}%`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DeepShield Analysis Report',
          text: shareText,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      alert('Report details copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Analysis Report</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>

          <div
            className={`rounded-xl p-6 mb-6 ${
              reportData.isAuthentic
                ? 'bg-green-50 border-2 border-green-200'
                : 'bg-red-50 border-2 border-red-200'
            }`}
          >
            <div className="flex items-center mb-4">
              {reportData.isAuthentic ? (
                <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
              ) : (
                <AlertTriangle className="h-8 w-8 text-red-600 mr-3" />
              )}
              <div>
                <h3
                  className={`text-xl font-bold ${
                    reportData.isAuthentic ? 'text-green-800' : 'text-red-800'
                  }`}
                >
                  {reportData.isAuthentic ? 'Content Appears Authentic' : 'Deepfake Detected'}
                </h3>
                <p
                  className={`${reportData.isAuthentic ? 'text-green-600' : 'text-red-600'}`}
                >
                  {reportData.confidenceScore.toFixed(2)}% confidence
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-800 mb-4">File Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">File Name:</span>
                  <span className="font-semibold">{reportData.fileName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">File Type:</span>
                  <span className="font-semibold">{reportData.fileType.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Report ID:</span>
                  <span className="font-semibold">{reportData.reportId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">
                    {reportData.analysisDate.toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-bold text-gray-800 mb-4">Risk Assessment</h4>
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Identity Theft Risk</span>
                  <span className="font-bold text-red-600">
                    {reportData.identityRiskScore.toFixed(0)}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all"
                    style={{ width: `${reportData.identityRiskScore}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <h4 className="font-bold text-gray-800 mb-4">Technical Analysis</h4>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(reportData.analysisDetails).map(([key, value]) => (
                <div key={key}>
                  <p className="text-sm text-gray-600 capitalize mb-2">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <div className="flex items-center">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                        style={{ width: `${value}%` }}
                      ></div>
                    </div>
                    <span className="ml-2 text-sm font-bold">{value.toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleDownload}
              className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Full Report
            </button>
            <button
              onClick={handleShare}
              className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center"
            >
              <Share2 className="h-5 w-5 mr-2" />
              Share Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;
