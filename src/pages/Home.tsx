import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Play, Users, Award, ArrowRight, Check } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: '🎥',
      title: 'Deepfake Detection',
      description: 'AI-powered analysis of images, videos, and audio',
      color: 'from-blue-600 to-blue-600'
    },
    {
      icon: '🧠',
      title: 'Identity Theft Scoring',
      description: 'Advanced severity assessment and risk analysis',
      color: 'from-cyan-600 to-rose-600'
    },
    {
      icon: '🎙',
      title: 'Real-Time Sync Detection',
      description: 'Subtitle and audio mismatch identification',
      color: 'from-red-600 to-orange-600'
    },
    {
      icon: '🧼',
      title: 'Face Recovery Technology',
      description: 'Reconstruct tampered and blurred regions',
      color: 'from-teal-600 to-blue-600'
    },
    {
      icon: '📄',
      title: 'Tamper-Proof Reports',
      description: 'Blockchain-verified PDF reports with QR codes',
      color: 'from-emerald-600 to-teal-600'
    },
    {
      icon: '🔁',
      title: 'Reverse Tracing',
      description: 'Find original content through face matching',
      color: 'from-blue-600 to-cyan-600'
    }
  ];

  const stats = [
    { label: 'Deepfakes Detected', value: '250K+', color: 'text-blue-600' },
    { label: 'Users Protected', value: '50K+', color: 'text-cyan-600' },
    { label: 'Reports Generated', value: '100K+', color: 'text-red-600' },
    { label: 'Accuracy Rate', value: '99.7%', color: 'text-teal-600' }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-cyan-600/10 to-red-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-red-600 bg-clip-text text-transparent">
                DeepShield
              </span>
              <br />
              <span className="text-3xl md:text-4xl text-gray-800">
                AI-Powered Deepfake Detection, Awareness & Legal Support Platform
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Protect yourself and others from AI-generated fake content with our comprehensive 
              detection suite, legal assistance, and awareness tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/detection"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
              >
                Start Detection
                <ArrowRight className="inline ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/victim-portal"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
              >
                Report Abuse
                <Shield className="inline ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  <p className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Comprehensive Protection Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced AI technologies working together to detect, prevent, and respond to deepfake threats
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:scale-105 h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-r from-blue-600/5 via-cyan-600/5 to-red-600/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">How DeepShield Works</h2>
            <p className="text-xl text-gray-600">Simple, secure, and reliable protection in three steps</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-600 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Upload Content</h3>
              <p className="text-gray-600">Upload your image, video, or audio file for analysis</p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-r from-cyan-600 to-rose-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">AI Analysis</h3>
              <p className="text-gray-600">Advanced AI models analyze content for authenticity</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-r from-red-600 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Get Results</h3>
              <p className="text-gray-600">Receive detailed reports with legal support options</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Protect Yourself?</h2>
            <p className="text-xl opacity-90 mb-8">
              Join thousands of users who trust DeepShield for comprehensive deepfake protection
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/detection"
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                Try Detection Now
              </Link>
              <Link
                to="/learning"
                className="px-8 py-4 bg-blue-700/50 text-white rounded-xl font-semibold hover:scale-105 transition-transform border border-white/20"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;