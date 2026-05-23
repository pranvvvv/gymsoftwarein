import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function StaffPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
            <p className="text-gray-600 mt-2">Manage trainers, staff, and roles.</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all">
            + Add Staff
          </button>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Arjun Singh', role: 'Senior Trainer', email: 'arjun@fitboat.com', phone: '+91-9876543200' },
            { name: 'Deepa Sharma', role: 'Nutritionist', email: 'deepa@fitboat.com', phone: '+91-9876543201' },
            { name: 'Vikram Patel', role: 'Manager', email: 'vikram@fitboat.com', phone: '+91-9876543202' },
          ].map((staff) => (
            <Card key={staff.name} className="hover:border-primary-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                    {staff.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{staff.name}</h3>
                    <p className="text-sm text-gray-500">{staff.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{staff.email}</p>
                  <p className="text-sm text-gray-600">{staff.phone}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
