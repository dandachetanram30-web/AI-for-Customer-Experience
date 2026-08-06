import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { LayoutDashboard, MessageSquare, ThumbsUp, Sparkles, Clock, CheckCircle2, User } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalInquiries: 12,
    satisfactionRate: 98,
    savedTimeMinutes: 45,
  });

  const categoryData = [
    { name: 'Audio', inquiries: 5, fill: '#2563eb' },
    { name: 'Wearables', inquiries: 4, fill: '#10b981' },
    { name: 'Electronics', inquiries: 3, fill: '#8b5cf6' },
    { name: 'Smart Home', inquiries: 2, fill: '#f59e0b' },
  ];

  const satisfactionData = [
    { name: 'Satisfied', value: 98, color: '#10b981' },
    { name: 'Needs Follow-up', value: 2, color: '#e2e8f0' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Header Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-blue-600/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100 bg-white/10 px-3 py-1 rounded-full">Customer Portal</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">Welcome back, {user?.name || 'Valued Customer'}!</h1>
            <p className="text-blue-100 text-sm mt-1">Here is your recent SmartSupport AI activity summary and personalized analytics.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 flex items-center gap-3">
            <User className="w-8 h-8 text-white/80" />
            <div>
              <span className="text-xs text-blue-100 block">Account Role</span>
              <span className="font-bold text-sm capitalize">{user?.role || 'Customer'}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">AI Help Conversations</span>
              <span className="text-2xl font-bold text-slate-900">{stats.totalInquiries}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ThumbsUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">Customer Satisfaction</span>
              <span className="text-2xl font-bold text-slate-900">{stats.satisfactionRate}%</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-medium block">Est. Time Saved</span>
              <span className="text-2xl font-bold text-slate-900">{stats.savedTimeMinutes} mins</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Category Interest Chart */}
          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Top Inquired Product Categories</h3>
            <p className="text-xs text-slate-500 mb-6">Distribution of your product questions by category</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="inquiries" radius={[8, 8, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Satisfaction Breakdown Chart */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">AI Resolution Rate</h3>
              <p className="text-xs text-slate-500 mb-4">Queries answered directly without escalation</p>
            </div>
            <div className="h-52 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={satisfactionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {satisfactionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-extrabold text-slate-900">98%</span>
                <span className="text-[11px] text-slate-500 font-medium">Solved</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 text-xs mt-2">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> Solved Instantaneously
              </span>
              <span className="flex items-center gap-1.5 font-medium text-slate-500">
                <span className="w-3 h-3 rounded-full bg-slate-200 inline-block"></span> Follow-up
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
