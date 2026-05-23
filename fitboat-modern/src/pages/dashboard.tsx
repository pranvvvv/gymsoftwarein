// Dashboard page with KPI metrics and charts

'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import { DashboardMetrics, Member } from '@/types';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockMetrics: DashboardMetrics = {
  activeMembers: 245,
  todayPlanExpiry: 3,
  todayCollection: 15000,
  weekCollection: 95000,
  pendingBalance: 35000,
  todayRenewal: 8,
  monthRenewal: 42,
  memberPresent: 32,
};

const chartData = [
  { month: 'Jan', collection: 45000, expenses: 35000 },
  { month: 'Feb', collection: 52000, expenses: 38000 },
  { month: 'Mar', collection: 48000, expenses: 36000 },
  { month: 'Apr', collection: 61000, expenses: 42000 },
  { month: 'May', collection: 75000, expenses: 48000 },
  { month: 'Jun', collection: 95000, expenses: 52000 },
];

const membershipData = [
  { name: 'Premium', value: 120, fill: '#14b8a6' },
  { name: 'Standard', value: 85, fill: '#0d9488' },
  { name: 'Basic', value: 40, fill: '#088a7c' },
];

export default function DashboardPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your gym overview.</p>
        </div>

        {/* KPI Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card
            title="Active Members"
            value={mockMetrics.activeMembers}
            icon="👥"
            trend="up"
            trendValue="+12%"
            gradient
          />
          <Card
            title="Today Plan Expiry"
            value={mockMetrics.todayPlanExpiry}
            icon="⏰"
            trend="down"
            trendValue="-5%"
          />
          <Card
            title="Today Collection"
            value={`₹${mockMetrics.todayCollection.toLocaleString()}`}
            icon="💰"
            trend="up"
            trendValue="+8%"
            gradient
          />
          <Card
            title="Pending Balance"
            value={`₹${mockMetrics.pendingBalance.toLocaleString()}`}
            icon="📊"
            trend="down"
            trendValue="-3%"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card
            title="Week Collection"
            value={`₹${mockMetrics.weekCollection.toLocaleString()}`}
            icon="📈"
            trend="up"
            trendValue="+15%"
          />
          <Card
            title="Today Renewal"
            value={mockMetrics.todayRenewal}
            icon="🔄"
            trend="up"
            trendValue="+2%"
            gradient
          />
          <Card
            title="Month Renewal"
            value={mockMetrics.monthRenewal}
            icon="📅"
            trend="up"
            trendValue="+18%"
          />
          <Card
            title="Member Present"
            value={mockMetrics.memberPresent}
            icon="✅"
            trend="neutral"
            trendValue="+1"
            gradient
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Collection vs Expenses Chart */}
          <Card title="Collection vs Expenses (This Month)" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="collection" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="#ec4899" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Membership Distribution */}
          <Card title="Membership Distribution">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={membershipData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {membershipData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Revenue Trend */}
        <Card title="Revenue Trend (Last 6 Months)">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="collection"
                stroke="#14b8a6"
                strokeWidth={3}
                dot={{ fill: '#14b8a6', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Membership Expiries This Month" subtitle="Renewals due">
            <div className="space-y-2">
              {[
                { name: 'Raj Kumar', date: 'Today', days: 0 },
                { name: 'Priya Singh', date: 'Tomorrow', days: 1 },
                { name: 'John Doe', date: 'May 22', days: 3 },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.date}</p>
                  </div>
                  <span className={item.days === 0 ? 'text-red-600 font-bold' : 'text-gray-600'}>
                    {item.days === 0 ? 'Today' : `In ${item.days} days`}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Birthdays & Anniversaries" subtitle="This month">
            <div className="space-y-2">
              {[
                { name: 'Amit Patel', type: 'Birthday', date: 'May 20' },
                { name: 'Deepa Verma', type: 'Anniversary', date: 'May 25' },
                { name: 'Neha Sharma', type: 'Birthday', date: 'May 28' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-primary-50 to-transparent">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.type}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary-600">{item.date}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
