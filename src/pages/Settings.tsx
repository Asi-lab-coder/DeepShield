import React, { useState } from 'react';
import { Moon, Sun, Bell, Shield, Globe, Volume2, Download, Trash2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    reports: true,
    security: true,
    marketing: false
  });

  const [privacy, setPrivacy] = useState({
    shareReports: false,
    anonymousUsage: true,
    dataRetention: '90',
    twoFactor: false
  });

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Settings
          </h1>
          <p className="text-xl text-gray-600">
            Customize your DeepShield experience and privacy preferences
          </p>
        </div>

        <div className="space-y-8">
          {/* Appearance */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-3 rounded-xl mr-4">
                {theme === 'dark' ? <Moon className="h-6 w-6 text-blue-600" /> : <Sun className="h-6 w-6 text-blue-600" />}
              </div>
              Appearance
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Theme</h3>
                  <p className="text-gray-600">Choose your preferred color scheme</p>
                </div>
                <button
                  onClick={toggleTheme}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    theme === 'dark' ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Language */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-3 rounded-xl mr-4">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              Language & Region
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`p-4 rounded-xl border-2 transition-all hover:scale-105 text-left ${
                    language === lang.code
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="font-semibold text-gray-800">{lang.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-3 rounded-xl mr-4">
                <Bell className="h-6 w-6 text-yellow-600" />
              </div>
              Notifications
            </h2>
            <div className="space-y-6">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-800 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {key === 'email' && 'Receive important updates via email'}
                      {key === 'push' && 'Browser push notifications'}
                      {key === 'sms' && 'Text message alerts for critical events'}
                      {key === 'reports' && 'Notifications for analysis completions'}
                      {key === 'security' && 'Security alerts and threat notifications'}
                      {key === 'marketing' && 'Product updates and feature announcements'}
                    </p>
                  </div>
                  <button
                    onClick={() => setNotifications({...notifications, [key]: !value})}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-xl mr-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              Privacy & Security
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Share Anonymous Reports</h3>
                  <p className="text-gray-600 text-sm">Help improve AI models with anonymized data</p>
                </div>
                <button
                  onClick={() => setPrivacy({...privacy, shareReports: !privacy.shareReports})}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    privacy.shareReports ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      privacy.shareReports ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Two-Factor Authentication</h3>
                  <p className="text-gray-600 text-sm">Add extra security to your account</p>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:scale-105 transition-transform">
                  Enable 2FA
                </button>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Data Retention</h3>
                <p className="text-gray-600 text-sm mb-4">How long to keep your analysis reports</p>
                <select
                  value={privacy.dataRetention}
                  onChange={(e) => setPrivacy({...privacy, dataRetention: e.target.value})}
                  className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                >
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                  <option value="365">1 year</option>
                  <option value="forever">Forever</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="bg-gradient-to-r from-gray-100 to-slate-100 p-3 rounded-xl mr-4">
                <Download className="h-6 w-6 text-gray-600" />
              </div>
              Data Management
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Export Your Data</h3>
                  <p className="text-gray-600 text-sm">Download all your reports and analysis history</p>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:scale-105 transition-transform flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">Delete Account</h3>
                  <p className="text-gray-600 text-sm">Permanently delete your account and all data</p>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-lg hover:scale-105 transition-transform flex items-center">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;