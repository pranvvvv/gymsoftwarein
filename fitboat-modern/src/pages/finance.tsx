import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function FinancePage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Finance</h1>
          <p className="text-gray-600 mt-2">Manage payments, invoices, and financial reports.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Total Revenue" value="₹5,25,000" icon="📈" trend="up" trendValue="+12%" gradient />
          <Card title="Total Expenses" value="₹2,15,000" icon="💸" trend="up" trendValue="+8%" />
          <Card title="Net Profit" value="₹3,10,000" icon="💎" trend="up" trendValue="+15%" gradient />
        </div>

        <Card title="Recent Transactions">
          <div className="space-y-2">
            {[
              { member: 'Raj Kumar', amount: 3000, date: 'Today', type: 'collection' },
              { member: 'Priya Singh', amount: 2000, date: 'Yesterday', type: 'collection' },
              { member: 'Staff Salary', amount: 50000, date: 'May 18', type: 'expense' },
            ].map((tx, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{tx.member}</p>
                  <p className="text-xs text-gray-500">{tx.date}</p>
                </div>
                <span className={`font-semibold ${tx.type === 'collection' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'collection' ? '+' : '-'}₹{tx.amount}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
