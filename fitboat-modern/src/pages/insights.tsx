import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { week: 'Week 1', insights: 45 },
  { week: 'Week 2', insights: 52 },
  { week: 'Week 3', insights: 48 },
  { week: 'Week 4', insights: 67 },
];

export default function InsightsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Insights & Analytics</h1>
          <p className="text-gray-600 mt-2">Deep dive into your gym's performance metrics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Member Growth" value="+12%" icon="📈" trend="up" gradient />
          <Card title="Retention Rate" value="92%" icon="💪" trend="up" />
          <Card title="Avg. Class Size" value="24" icon="👥" trend="neutral" />
          <Card title="Revenue Growth" value="+18%" icon="💰" trend="up" gradient />
        </div>

        <Card title="Weekly Activity">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="insights" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Top Performing Classes">
            <div className="space-y-2">
              {['Yoga', 'CrossFit', 'Cardio', 'Strength'].map((cls, idx) => (
                <div key={idx} className="flex items-center justify-between p-2">
                  <span className="text-sm font-medium text-gray-700">{cls}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-primary-600 h-2 rounded-full" style={{width: `${(idx + 1) * 25}%`}} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Member Satisfaction">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Average Rating</p>
                <p className="text-3xl font-bold text-primary-600">4.8/5.0 ⭐</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Reviews</p>
                <p className="text-2xl font-bold text-gray-900">234</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
