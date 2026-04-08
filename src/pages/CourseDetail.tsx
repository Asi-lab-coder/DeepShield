import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Clock, Book, Award, CheckCircle, Lock } from 'lucide-react';
import { getCourseById } from '../data/coursesData';
import { useAuth } from '../contexts/AuthContext';
import { getUserProgress, getCertificateByCourseId } from '../utils/courseProgress';

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!courseId) {
    navigate('/learning');
    return null;
  }

  const course = getCourseById(courseId);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Not Found</h2>
          <button
            onClick={() => navigate('/learning')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const progress = user ? getUserProgress(user.id, courseId) : null;
  const certificate = user ? getCertificateByCourseId(user.id, courseId) : null;
  const completedLessons = progress?.completedLessons || [];
  const progressPercentage = Math.round((completedLessons.length / course.totalLessons) * 100);

  const startCourse = () => {
    if (!user) {
      alert('Please login to start the course');
      navigate('/account');
      return;
    }
    navigate(`/lesson/${courseId}/${course.lessons[0].id}`);
  };

  const continueCourse = () => {
    if (!user) {
      alert('Please login to continue');
      navigate('/account');
      return;
    }

    const nextLesson = course.lessons.find(
      lesson => !completedLessons.includes(lesson.id)
    );

    if (nextLesson) {
      navigate(`/lesson/${courseId}/${nextLesson.id}`);
    } else if (certificate) {
      navigate(`/course-complete/${courseId}`);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/learning')}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-64">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                  {course.difficulty}
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                  {course.category}
                </span>
                {certificate && (
                  <span className="px-3 py-1 bg-green-500 rounded-full text-sm font-semibold flex items-center">
                    <Award className="h-4 w-4 mr-1" />
                    Certified
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
              <p className="text-lg opacity-90">{course.description}</p>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">{course.duration}</p>
                <p className="text-sm text-gray-600">Total Duration</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <Book className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">{course.totalLessons} Lessons</p>
                <p className="text-sm text-gray-600">Comprehensive Content</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="font-semibold text-gray-800">Certificate</p>
                <p className="text-sm text-gray-600">Upon Completion</p>
              </div>
            </div>

            {progressPercentage > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">Your Progress</h3>
                  <span className="font-bold text-blue-600">{progressPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {completedLessons.length} of {course.totalLessons} lessons completed
                </p>
              </div>
            )}

            <div className="flex gap-4 mb-8">
              {progressPercentage === 0 ? (
                <button
                  onClick={startCourse}
                  className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform font-semibold flex items-center justify-center"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Start Course
                </button>
              ) : progressPercentage === 100 ? (
                <button
                  onClick={() => navigate(`/course-complete/${courseId}`)}
                  className="flex-1 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl hover:scale-105 transition-transform font-semibold flex items-center justify-center"
                >
                  <Award className="h-5 w-5 mr-2" />
                  View Certificate
                </button>
              ) : (
                <button
                  onClick={continueCourse}
                  className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform font-semibold flex items-center justify-center"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Continue Learning
                </button>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Course Curriculum</h2>
              <div className="space-y-3">
                {course.lessons.map((lesson, index) => {
                  const isCompleted = completedLessons.includes(lesson.id);
                  const isLocked = index > 0 && !completedLessons.includes(course.lessons[index - 1].id) && !isCompleted;

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        if (!user) {
                          alert('Please login to access lessons');
                          navigate('/account');
                        } else if (!isLocked) {
                          navigate(`/lesson/${courseId}/${lesson.id}`);
                        }
                      }}
                      disabled={isLocked}
                      className={`w-full text-left p-5 rounded-xl transition-all ${
                        isLocked
                          ? 'bg-gray-100 cursor-not-allowed opacity-60'
                          : isCompleted
                          ? 'bg-green-50 border-2 border-green-200 hover:bg-green-100'
                          : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                              isCompleted
                                ? 'bg-green-500 text-white'
                                : isLocked
                                ? 'bg-gray-300 text-gray-500'
                                : 'bg-blue-100 text-blue-600'
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle className="h-6 w-6" />
                            ) : isLocked ? (
                              <Lock className="h-5 w-5" />
                            ) : (
                              lesson.orderIndex
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 mb-1">{lesson.title}</h4>
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="h-4 w-4 mr-1" />
                              {lesson.duration}
                            </div>
                          </div>
                        </div>
                        {isCompleted && (
                          <span className="text-green-600 text-sm font-semibold mr-2">Completed</span>
                        )}
                        {isLocked && (
                          <span className="text-gray-500 text-sm mr-2">Locked</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
