import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, UserPlus } from 'lucide-react';

const AuthLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              DeepShield
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-Powered Deepfake Detection Platform
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
            Welcome to DeepShield
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Protect yourself from AI-generated fake content with our comprehensive detection suite
          </p>

          <div className="space-y-4">
            <button
              onClick={() => navigate('/account')}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg flex items-center justify-center"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              Create Account
            </button>

            <button
              onClick={() => navigate('/account')}
              className="w-full py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <Lock className="h-5 w-5 mr-2" />
              Login
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-3">Key Features:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                AI-powered deepfake detection
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></div>
                Comprehensive security courses
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-teal-500 rounded-full mr-2"></div>
                Legal support and resources
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                Chrome extension for real-time protection
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLanding;
