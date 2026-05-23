import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function ReportsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-2">Generate and analyze business insights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Monthly Report" gradient>
            <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
              Generate Report
            </button>
          </Card>
          <Card title="Member Analytics" gradient>
            <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
              View Details
            </button>
          </Card>
          <Card title="Revenue Analysis">
            <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
              Export Data
            </button>
          </Card>
          <Card title="Attendance Trends">
            <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
              View Chart
            </button>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
