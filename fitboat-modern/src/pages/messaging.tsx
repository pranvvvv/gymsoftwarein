import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function MessagingPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Messaging</h1>
            <p className="text-gray-600 mt-2">Send notifications and messages to members.</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all">
            + New Message
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="SMS Campaign" gradient>
            <div className="space-y-3">
              <input type="text" placeholder="Message template" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select recipients</option>
                <option>All Members</option>
                <option>Active Members</option>
                <option>Premium Members</option>
              </select>
              <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">
                Send SMS
              </button>
            </div>
          </Card>

          <Card title="Email Campaign" gradient>
            <div className="space-y-3">
              <input type="text" placeholder="Subject" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
              <textarea placeholder="Message" className="w-full px-4 py-2 border border-gray-300 rounded-lg h-20"></textarea>
              <button className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700">
                Send Email
              </button>
            </div>
          </Card>
        </div>

        <Card title="Recent Messages">
          <div className="space-y-2">
            {[
              { type: 'SMS', recipients: 245, date: 'Today', status: 'Sent' },
              { type: 'Email', recipients: 180, date: 'Yesterday', status: 'Sent' },
              { type: 'Push', recipients: 312, date: 'May 18', status: 'Sent' },
            ].map((msg, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{msg.type} Campaign</p>
                  <p className="text-xs text-gray-500">{msg.recipients} recipients • {msg.date}</p>
                </div>
                <span className="text-sm font-semibold text-green-600">{msg.status}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
