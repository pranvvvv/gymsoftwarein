import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function LeadsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
            <p className="text-gray-600 mt-2">Track and manage potential customers.</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all">
            + New Lead
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="New" value="12" icon="🆕" gradient />
          <Card title="Contacted" value="8" icon="📞" />
          <Card title="Interested" value="15" icon="👀" />
          <Card title="Converted" value="24" icon="✅" gradient />
        </div>

        <Card title="Recent Leads">
          <div className="space-y-2">
            {[
              { name: 'Ananya Kapoor', source: 'Website', status: 'New', date: 'Today' },
              { name: 'Rohit Gupta', source: 'Referral', status: 'Interested', date: 'Yesterday' },
              { name: 'Neha Jain', source: 'Social Media', status: 'Contacted', date: 'May 18' },
            ].map((lead, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{lead.name}</p>
                  <p className="text-xs text-gray-500">{lead.source} • {lead.date}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  lead.status === 'New' ? 'bg-blue-100 text-blue-800' :
                  lead.status === 'Interested' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
