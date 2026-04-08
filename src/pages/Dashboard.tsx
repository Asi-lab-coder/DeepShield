import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, AlertTriangle, Globe, Calendar, Filter } from 'lucide-react';

const Dashboard = () => {
  const [timeframe, setTimeframe] = useState('7d');

  const stats = [
    { label: 'Total Reports', value: '12,845', change: '+23%', color: 'purple', icon: <BarChart3 /> },
    { label: 'Deepfakes Detected', value: '3,247', change: '+18%', color: 'pink', icon: <AlertTriangle /> },
    { label: 'Active Users', value: '8,932', change: '+12%', color: 'red', icon: <Users /> },
    { label: 'Victim Reports', value: '542', change: '+8%', color: 'violet', icon: <TrendingUp /> }
  ];

  const topFakeTypes = [
    { type: 'Face Swap Videos', count: 1247, percentage: 38.4, color: 'purple' },
    { type: 'Voice Cloning', count: 891, percentage: 27.4, color: 'pink' },
    { type: 'Full Body Deepfakes', count: 623, percentage: 19.2, color: 'red' },
    { type: 'Text-to-Speech Fakes', count: 486, percentage: 15.0, color: 'violet' }
  ];

  const regionData = [
    { region: 'North America', reports: 4523, risk: 'Medium', color: 'blue' },
    { region: 'Europe', reports: 3891, risk: 'High', color: 'green' },
    { region: 'Asia Pacific', reports: 3245, risk: 'High', color: 'orange' },
    { region: 'Latin America', reports: 1186, risk: 'Low', color: 'teal' }
  ];

  const recentActivity = [
    { time: '2 min ago', event: 'High-risk deepfake detected', user: 'User #8934', severity: 'high' },
    { time: '5 min ago', event: 'Victim report submitted', user: 'User #8923', severity: 'critical' },
    { time: '12 min ago', event: 'Bulk analysis completed', user: 'Enterprise Client', severity: 'medium' },
    { time: '18 min ago', event: 'Legal consultation requested', user: 'User #8901', severity: 'high' },
    { time: '25 min ago', event: 'Chrome extension detection', user: 'User #8876', severity: 'medium' }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              Admin Dashboard
            </h1>
            <p className="text-xl text-gray-600">Monitor platform activity and threat analytics</p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} vs last period
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-r from-${stat.color}-100 to-${stat.color}-200 text-${stat.color}-600`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Top Fake Types */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Top Deepfake Types</h2>
            <div className="space-y-4">
              {topFakeTypes.map((type, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{type.type}</p>
                    <div className="flex items-center mt-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`bg-gradient-to-r from-${type.color}-500 to-${type.color}-400 h-2 rounded-full transition-all`}
                          style={{ width: `${type.percentage}%` }}
                        ></div>
                      </div>
                      <span className="ml-3 text-sm font-bold text-gray-600">{type.percentage}%</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-bold text-gray-800">{type.count}</p>
                    <p className="text-sm text-gray-500">detections</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Data */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Regional Activity</h2>
            <div className="space-y-4">
              {regionData.map((region, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className={`w-4 h-4 rounded-full bg-${region.color}-500`}></div>
                    <div>
                      <p className="font-semibold text-gray-800">{region.region}</p>
                      <p className="text-sm text-gray-500">{region.reports} reports</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    region.risk === 'High' ? 'bg-red-100 text-red-600' :
                    region.risk === 'Medium' ? 'bg-orange-100 text-orange-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {region.risk} Risk
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.severity === 'critical' ? 'bg-red-500' :
                    activity.severity === 'high' ? 'bg-orange-500' :
                    'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="font-semibold text-gray-800">{activity.event}</p>
                    <p className="text-sm text-gray-500">{activity.user}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;