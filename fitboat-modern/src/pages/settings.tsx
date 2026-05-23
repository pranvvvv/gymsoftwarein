import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function SettingsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Manage system configuration and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Account Settings" gradient>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gym Name</label>
                <input type="text" placeholder="Your Gym Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="admin@gym.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>
              <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">
                Save Changes
              </button>
            </div>
          </Card>

          <Card title="Payment Gateway" gradient>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gateway</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Razorpay</option>
                  <option>PayPal</option>
                  <option>Stripe</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                <input type="password" placeholder="••••••••••" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              </div>
              <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">
                Update Gateway
              </button>
            </div>
          </Card>

          <Card title="Notifications">
            <div className="space-y-3">
              {['Email alerts', 'SMS notifications', 'Push notifications', 'Member reminders'].map((item) => (
                <label key={item} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm font-medium text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </Card>

          <Card title="Data & Security">
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                Backup Data
              </button>
              <button className="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700">
                Export Data
              </button>
              <button className="w-full px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700">
                Reset Password
              </button>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
