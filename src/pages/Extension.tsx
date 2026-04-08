import React, { useState } from 'react';
import { Chrome, Download, Shield, Play, CheckCircle, Monitor, Smartphone } from 'lucide-react';

const Extension = () => {
  const [installStep, setInstallStep] = useState(1);

  const features = [
    {
      icon: '🔍',
      title: 'Real-time Detection',
      description: 'Automatically scan videos on YouTube, social media, and news sites'
    },
    {
      icon: '⚡',
      title: 'Instant Alerts',
      description: 'Get immediate notifications when deepfake content is detected'
    },
    {
      icon: '📊',
      title: 'Confidence Scoring',
      description: 'See detailed analysis with confidence percentages for each detection'
    },
    {
      icon: '🔒',
      title: 'Privacy Protected',
      description: 'All analysis happens locally - your browsing data stays private'
    },
    {
      icon: '🎯',
      title: 'Smart Filtering',
      description: 'Customize detection sensitivity and filter by content type'
    },
    {
      icon: '📱',
      title: 'Cross-Platform',
      description: 'Works on all major browsers and operating systems'
    }
  ];

  const installSteps = [
    {
      title: 'Download Extension',
      description: 'Click the download button to get the latest version',
      action: 'Download from Chrome Web Store'
    },
    {
      title: 'Install & Activate',
      description: 'Follow Chrome\'s installation prompts and pin the extension',
      action: 'Add to Chrome'
    },
    {
      title: 'Configure Settings',
      description: 'Set your detection preferences and notification settings',
      action: 'Open Extension Settings'
    },
    {
      title: 'Start Protecting',
      description: 'Browse normally - the extension will work automatically',
      action: 'Begin Detection'
    }
  ];

  const supportedPlatforms = [
    { name: 'YouTube', icon: '📺', status: 'Full Support' },
    { name: 'Facebook', icon: '📘', status: 'Full Support' },
    { name: 'Instagram', icon: '📸', status: 'Full Support' },
    { name: 'TikTok', icon: '🎵', status: 'Full Support' },
    { name: 'Twitter/X', icon: '🐦', status: 'Full Support' },
    { name: 'LinkedIn', icon: '💼', status: 'Partial Support' },
    { name: 'Reddit', icon: '🔴', status: 'Full Support' },
    { name: 'News Sites', icon: '📰', status: 'Full Support' }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-blue-600 w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform">
            <Chrome className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-600 bg-clip-text text-transparent mb-4">
            DeepShield Chrome Extension
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Protect yourself while browsing with real-time deepfake detection across all major platforms
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-lg flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Add to Chrome - Free
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg border border-gray-200 flex items-center">
              <Play className="h-5 w-5 mr-2" />
              Watch Demo
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Installation Guide */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Easy Installation</h2>
            <div className="space-y-6">
              {installSteps.map((step, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                    installStep === index + 1
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setInstallStep(index + 1)}
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 ${
                      installStep > index + 1
                        ? 'bg-green-500 text-white'
                        : installStep === index + 1
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {installStep > index + 1 ? <CheckCircle className="h-5 w-5" /> : index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 ml-14">{step.description}</p>
                  <button className="ml-14 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:scale-105 transition-transform">
                    {step.action}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Supported Platforms</h2>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid grid-cols-2 gap-4">
                {supportedPlatforms.map((platform, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{platform.icon}</span>
                      <span className="font-semibold text-gray-800">{platform.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      platform.status === 'Full Support'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-orange-100 text-orange-600'
                    }`}>
                      {platform.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Browser Compatibility</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Chrome 88+</span>
                  <CheckCircle className="h-5 w-5 text-green-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span>Edge 88+</span>
                  <CheckCircle className="h-5 w-5 text-green-300" />
                </div>
                <div className="flex items-center justify-between">
                  <span>Brave 1.20+</span>
                  <CheckCircle className="h-5 w-5 text-green-300" />
                </div>
                <div className="flex items-center justify-between text-blue-200">
                  <span>Firefox (Coming Soon)</span>
                  <div className="h-5 w-5 border-2 border-blue-300 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-12 text-white text-center">
          <Shield className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Privacy by Design</h2>
          <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
            Our extension processes everything locally on your device. No browsing data, videos, or personal information ever leaves your computer.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 rounded-xl p-6">
              <Monitor className="h-8 w-8 mx-auto mb-3" />
              <p className="font-semibold">Local Processing</p>
            </div>
            <div className="bg-white/20 rounded-xl p-6">
              <Shield className="h-8 w-8 mx-auto mb-3" />
              <p className="font-semibold">Zero Data Collection</p>
            </div>
            <div className="bg-white/20 rounded-xl p-6">
              <CheckCircle className="h-8 w-8 mx-auto mb-3" />
              <p className="font-semibold">Open Source</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Extension;