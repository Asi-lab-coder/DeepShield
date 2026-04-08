import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Book, Award, Clock, ArrowRight, CheckCircle, Calendar } from 'lucide-react';
import { courses } from '../data/coursesData';
import { useAuth } from '../contexts/AuthContext';
import { getUserProgress, getUserCertificates } from '../utils/courseProgress';

const Learning = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses', icon: '📚', color: 'blue' },
    { id: 'Basics', name: 'Deepfake Basics', icon: '🎭', color: 'purple' },
    { id: 'Detection', name: 'Detection Methods', icon: '🔍', color: 'pink' },
    { id: 'Legal', name: 'Legal Framework', icon: '⚖️', color: 'red' },
    { id: 'Prevention', name: 'Prevention Tips', icon: '🛡️', color: 'green' }
  ];

  const filteredCourses = activeCategory === 'all'
    ? courses
    : courses.filter(course => course.category === activeCategory);

  const getProgressPercentage = (courseId: string, totalLessons: number): number => {
    if (!user) return 0;
    const progress = getUserProgress(user.id, courseId);
    if (!progress) return 0;
    return Math.round((progress.completedLessons.length / totalLessons) * 100);
  };

  const hasCertificate = (courseId: string): boolean => {
    if (!user) return false;
    const certificates = getUserCertificates(user.id);
    return certificates.some(cert => cert.courseId === courseId);
  };

  const realCases = [
    {
      title: 'Celebrity Deepfake Scam Ring Busted',
      description: 'How investigators tracked down a network creating fake celebrity endorsements',
      date: '2024-12-15',
      category: 'Investigation',
      impact: 'High',
      readTime: '8 min'
    },
    {
      title: 'Revenge Porn Deepfake Case Study',
      description: 'Legal proceedings and victim support in a landmark deepfake abuse case',
      date: '2024-12-10',
      category: 'Legal',
      impact: 'Critical',
      readTime: '12 min'
    },
    {
      title: 'Political Deepfake During Elections',
      description: 'How deepfake videos were used to manipulate public opinion',
      date: '2024-12-05',
      category: 'Politics',
      impact: 'High',
      readTime: '10 min'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Learn Secure Digital Practices
          </h1>
          <p className="text-xl text-gray-600">
            Complete courses and earn professional certificates in deepfake detection
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {activeCategory === 'all' ? `All Courses (${filteredCourses.length})` : `${activeCategory} Courses`}
            </h2>
            <div className="grid gap-6">
              {filteredCourses.map((course) => {
                const progress = getProgressPercentage(course.id, course.totalLessons);
                const certified = hasCertificate(course.id);

                return (
                  <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 relative">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-48 md:h-full object-cover"
                        />
                        {certified && (
                          <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                            <Award className="h-4 w-4 mr-1" />
                            Certified
                          </div>
                        )}
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                            {course.difficulty}
                          </span>
                          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                            {course.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                        <p className="text-gray-600 mb-4">{course.description}</p>

                        {progress > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-semibold text-blue-600">{progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {course.duration}
                            </span>
                            <span className="flex items-center">
                              <Book className="h-4 w-4 mr-1" />
                              {course.totalLessons} lessons
                            </span>
                          </div>
                          <button
                            onClick={() => navigate(`/course/${course.id}`)}
                            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform flex items-center"
                          >
                            <Play className="h-4 w-4 mr-2" />
                            {progress > 0 ? 'Continue' : 'Start Course'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Progress</h2>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Certificates Earned</h3>
                <p className="text-4xl font-bold mb-2">{user ? getUserCertificates(user.id).length : 0}</p>
                <p className="text-blue-100 mb-4">Professional certifications</p>
                <button
                  onClick={() => navigate('/account')}
                  className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors w-full"
                >
                  View Certificates
                </button>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Courses Completed</h3>
                <p className="text-4xl font-bold mb-2">
                  {user ? courses.filter(c => getProgressPercentage(c.id, c.totalLessons) === 100).length : 0}
                </p>
                <p className="text-blue-100 mb-4">Out of {courses.length} total courses</p>
              </div>

              <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Get Chrome Extension</h3>
                <p className="text-green-100 mb-4">Real-time deepfake detection while browsing</p>
                <button
                  onClick={() => navigate('/extension')}
                  className="bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors w-full"
                >
                  Install Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Real Case Studies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {realCases.map((case_, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    case_.impact === 'Critical' ? 'bg-red-100 text-red-600' :
                    case_.impact === 'High' ? 'bg-orange-100 text-orange-600' :
                    'bg-yellow-100 text-yellow-600'
                  }`}>
                    {case_.impact} Impact
                  </span>
                  <span className="text-sm text-gray-500">{case_.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{case_.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{case_.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    {new Date(case_.date).toLocaleDateString()}
                  </div>
                  <button
                    onClick={() => navigate(`/case-study/${index + 1}`)}
                    className="text-blue-600 hover:text-blue-700 font-semibold flex items-center"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white text-center">
          <Award className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Earn Professional Certificates</h2>
          <p className="text-xl opacity-90 mb-8">
            Complete courses and receive industry-recognized certificates in deepfake detection and digital security
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg"
            >
              Browse Courses
            </button>
            <button
              onClick={() => navigate('/detection')}
              className="px-8 py-4 bg-white/20 text-white rounded-xl font-semibold hover:scale-105 transition-transform border border-white/30"
            >
              Try Detection Tool
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learning;
