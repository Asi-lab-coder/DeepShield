import React from 'react';
import { CheckCircle, Clock, Lock } from 'lucide-react';

interface LessonCardProps {
  lesson: {
    id: string;
    title: string;
    duration: string;
    order_index: number;
  };
  isCompleted: boolean;
  isLocked: boolean;
  onClick: () => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, isCompleted, isLocked, onClick }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className={`w-full text-left p-4 rounded-xl transition-all ${
        isLocked
          ? 'bg-gray-100 cursor-not-allowed opacity-60'
          : isCompleted
          ? 'bg-green-50 border-2 border-green-200 hover:bg-green-100'
          : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-md'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
              isCompleted
                ? 'bg-green-500 text-white'
                : isLocked
                ? 'bg-gray-300 text-gray-500'
                : 'bg-blue-100 text-blue-600'
            }`}
          >
            {isCompleted ? (
              <CheckCircle className="h-5 w-5" />
            ) : isLocked ? (
              <Lock className="h-5 w-5" />
            ) : (
              lesson.order_index
            )}
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">{lesson.title}</h4>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Clock className="h-3 w-3 mr-1" />
              {lesson.duration}
            </div>
          </div>
        </div>
        {isCompleted && (
          <span className="text-green-600 text-sm font-semibold">Completed</span>
        )}
      </div>
    </button>
  );
};

export default LessonCard;
