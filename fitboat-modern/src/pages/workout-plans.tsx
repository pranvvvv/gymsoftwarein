import React from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';

export default function WorkoutPlansPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Workout Plans</h1>
            <p className="text-gray-600 mt-2">Create and manage training programs.</p>
          </div>
          <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all">
            + New Workout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Push Day', exercises: 8, duration: 60, difficulty: 'Intermediate', members: 52 },
            { name: 'Pull Day', exercises: 7, duration: 60, difficulty: 'Advanced', members: 38 },
            { name: 'Leg Day', exercises: 6, duration: 45, difficulty: 'Beginner', members: 65 },
          ].map((plan) => (
            <Card key={plan.name} title={plan.name} gradient>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                    {plan.difficulty}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-gray-600">Exercises</p>
                    <p className="text-xl font-bold text-gray-900">{plan.exercises}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Duration</p>
                    <p className="text-xl font-bold text-gray-900">{plan.duration}m</p>
                  </div>
                </div>
                <div className="pt-2 border-t border-primary-200">
                  <p className="text-xs text-gray-500">Assigned Members</p>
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
