import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getCourseById } from '../data/coursesData';
import CertificatePreview from '../components/CertificatePreview';
import { generateCertificateNumber, generateHash } from '../utils/hashGenerator';
import { issueCertificate, getCertificateByCourseId } from '../utils/courseProgress';

const CourseComplete = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showCertificate, setShowCertificate] = useState(false);

  if (!courseId) {
    navigate('/learning');
    return null;
  }

  const course = getCourseById(courseId);

  if (!course) {
    navigate('/learning');
    return null;
  }

  useEffect(() => {
    if (!user) {
      navigate('/account');
      return;
    }

    const existingCert = getCertificateByCourseId(user.id, courseId);
    if (!existingCert) {
      const certificate = {
        certificateNumber: generateCertificateNumber(user.id, courseId),
        courseId,
        courseName: course.title,
        userName: user.name,
        issuedAt: new Date(),
        verificationHash: generateHash(`${user.id}-${courseId}-${Date.now()}`)
      };
      issueCertificate(user.id, certificate);
    }
  }, [user, courseId, course, navigate]);

  if (!user) return null;

  const certificate = getCertificateByCourseId(user.id, courseId);

  const certificateData = certificate ? {
    userName: certificate.userName,
    courseName: certificate.courseName,
    completionDate: certificate.issuedAt,
    certificateNumber: certificate.certificateNumber,
    verificationHash: certificate.verificationHash
  } : {
    userName: user.name,
    courseName: course.title,
    completionDate: new Date(),
    certificateNumber: generateCertificateNumber(user.id, courseId),
    verificationHash: generateHash(`${user.id}-${courseId}-${Date.now()}`)
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-12 text-white text-center mb-8">
          <div className="bg-white/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="h-12 w-12" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Congratulations!</h1>
          <p className="text-2xl text-green-100 mb-6">
            You've completed {course.title}
          </p>
          <div className="flex items-center justify-center gap-8 text-green-100">
            <div>
              <p className="text-3xl font-bold">{course.totalLessons}</p>
              <p className="text-sm">Lessons Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm">Course Progress</p>
            </div>
            <div>
              <p className="text-3xl font-bold">
                <CheckCircle className="h-8 w-8 inline" />
              </p>
              <p className="text-sm">Certified</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">What You've Learned</h2>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                Core concepts of deepfake technology
              </li>
              <li className="flex items-center text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                Detection techniques and methods
              </li>
              <li className="flex items-center text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                Legal rights and protection strategies
              </li>
              <li className="flex items-center text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                Real-world case studies and examples
              </li>
              <li className="flex items-center text-gray-700">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                Best practices for digital safety
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Achievement</h2>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-700">Certificate Number:</span>
                <span className="text-blue-600 font-mono text-sm">
                  {certificateData.certificateNumber}
                </span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-700">Issued Date:</span>
                <span className="text-gray-600">
                  {certificateData.completionDate.toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-700">Verification:</span>
                <span className="text-gray-600 font-mono text-xs">
                  {certificateData.verificationHash.substring(0, 12)}...
                </span>
              </div>
            </div>
            <button
              onClick={() => setShowCertificate(true)}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform font-semibold flex items-center justify-center"
            >
              <Award className="h-5 w-5 mr-2" />
              View & Download Certificate
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Continue Learning</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/learning')}
              className="p-4 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl hover:scale-105 transition-all text-left"
            >
              <h3 className="font-bold text-gray-800 mb-2">More Courses</h3>
              <p className="text-sm text-gray-600">Explore other security topics</p>
            </button>
            <button
              onClick={() => navigate('/detection')}
              className="p-4 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl hover:scale-105 transition-all text-left"
            >
              <h3 className="font-bold text-gray-800 mb-2">Test Your Skills</h3>
              <p className="text-sm text-gray-600">Analyze real content</p>
            </button>
            <button
              onClick={() => navigate('/extension')}
              className="p-4 bg-gradient-to-r from-green-100 to-teal-100 rounded-xl hover:scale-105 transition-all text-left"
            >
              <h3 className="font-bold text-gray-800 mb-2">Get Protected</h3>
              <p className="text-sm text-gray-600">Install browser extension</p>
            </button>
          </div>
        </div>

        {showCertificate && (
          <CertificatePreview
            certificateData={certificateData}
            onClose={() => setShowCertificate(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CourseComplete;
