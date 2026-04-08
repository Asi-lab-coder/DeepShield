import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Book } from 'lucide-react';
import { getCourseById, getLessonById } from '../data/coursesData';
import { useAuth } from '../contexts/AuthContext';
import { markLessonComplete, getUserProgress, isCourseComplete, completeCourse } from '../utils/courseProgress';

const LessonView = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!user) {
      alert('Please login to access lessons');
      navigate('/account');
    }
  }, [user, navigate]);

  if (!courseId || !lessonId) {
    navigate('/learning');
    return null;
  }

  const course = getCourseById(courseId);
  const lesson = getLessonById(courseId, lessonId);

  if (!course || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Book className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Lesson not found</p>
          <button
            onClick={() => navigate('/learning')}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const progress = user ? getUserProgress(user.id, courseId) : null;
  const completedLessons = progress?.completedLessons || [];
  const isLessonCompleted = completedLessons.includes(lessonId);

  const handleComplete = () => {
    if (!user) return;

    setIsCompleted(true);
    markLessonComplete(user.id, courseId, lessonId);

    setTimeout(() => {
      const currentIndex = course.lessons.findIndex(l => l.id === lessonId);

      if (currentIndex < course.lessons.length - 1) {
        const nextLesson = course.lessons[currentIndex + 1];
        navigate(`/lesson/${courseId}/${nextLesson.id}`);
        setIsCompleted(false);
      } else {
        if (isCourseComplete(user.id, courseId, course.totalLessons)) {
          completeCourse(user.id, courseId);
          navigate(`/course-complete/${courseId}`);
        }
      }
    }, 1500);
  };

  const goToPrevious = () => {
    const currentIndex = course.lessons.findIndex(l => l.id === lessonId);
    if (currentIndex > 0) {
      const prevLesson = course.lessons[currentIndex - 1];
      navigate(`/lesson/${courseId}/${prevLesson.id}`);
    }
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl font-bold text-gray-800 mt-8 mb-4">{line.slice(2)}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-6 mb-3">{line.slice(3)}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-bold text-gray-700 mt-5 mb-2">{line.slice(4)}</h3>;
      }
      if (line.startsWith('- ')) {
        return <li key={index} className="text-gray-700 ml-6 mb-1 leading-relaxed">{line.slice(2)}</li>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={index} className="font-bold text-gray-800 my-3">{line.slice(2, -2)}</p>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <p key={index} className="text-gray-700 leading-relaxed mb-3">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(`/course/${courseId}`)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to {course.title}
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-gray-500 mb-2">
                Lesson {lesson.orderIndex} of {course.totalLessons}
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{lesson.title}</h1>
              <p className="text-gray-600">{lesson.duration}</p>
            </div>
            {(isCompleted || isLessonCompleted) && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-6 w-6 mr-2" />
                <span className="font-semibold">Completed</span>
              </div>
            )}
          </div>

          <div className="prose max-w-none">
            {renderContent(lesson.content)}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={goToPrevious}
            disabled={lesson.orderIndex === 1}
            className="px-6 py-3 bg-gray-200 text-gray-600 rounded-xl hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </button>

          {lesson.orderIndex === course.totalLessons ? (
            <button
              onClick={handleComplete}
              disabled={isCompleted || isLessonCompleted}
              className="px-8 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl hover:scale-105 transition-transform disabled:opacity-50 flex items-center"
            >
              {isCompleted || isLessonCompleted ? (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Completed
                </>
              ) : (
                'Complete Course'
              )}
            </button>
          ) : (
            <button
              onClick={handleComplete}
              disabled={isCompleted || isLessonCompleted}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform disabled:opacity-50 flex items-center"
            >
              {isCompleted || isLessonCompleted ? (
                <>
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Completed
                </>
              ) : (
                <>
                  Complete & Continue
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonView;
