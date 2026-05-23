import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function MemberAppPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Member App</h1>
          <p className="text-gray-600 mt-2">Configure member mobile app settings.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="App Information" gradient>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Version</p>
                <p className="text-xl font-bold text-gray-900">v2.1.0</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Live</span>
              </div>
              <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">
                Update App
              </button>
            </div>
          </Card>

          <Card title="Features">
            <div className="space-y-2">
              {['Class Booking', 'Progress Tracking', 'Notifications', 'Payments'].map((feature) => (
                <div key={feature} className="flex items-center justify-between p-2">
                  <span className="text-sm font-medium text-gray-700">{feature}</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
