import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function DietPlansPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Diet Plans</h1>
            <p className="text-gray-600 mt-2">Create and manage nutrition plans for members.</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all">
            + New Diet Plan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Muscle Gain', calories: 3500, macro: '40% Protein, 40% Carbs, 20% Fat', members: 45 },
            { name: 'Fat Loss', calories: 2500, macro: '35% Protein, 45% Carbs, 20% Fat', members: 38 },
            { name: 'Maintenance', calories: 2800, macro: '30% Protein, 50% Carbs, 20% Fat', members: 32 },
          ].map((plan) => (
            <Card key={plan.name} title={plan.name} gradient>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Daily Calories</p>
                  <p className="text-2xl font-bold text-primary-600">{plan.calories}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Macronutrients</p>
                  <p className="text-sm font-medium text-gray-900">{plan.macro}</p>
                </div>
                <div className="pt-2 border-t border-primary-200">
                  <p className="text-xs text-gray-500">Active Members</p>
                  <p className="text-xl font-bold text-gray-900">{plan.members}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
