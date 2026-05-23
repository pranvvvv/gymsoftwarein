// Memberships management page

'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import { Membership } from '@/types';

const mockMemberships: Membership[] = [
  {
    id: '1',
    name: 'Premium',
    duration: 12,
    durationUnit: 'monthly',
    price: 3000,
    benefits: ['Gym access', 'Personal trainer', 'Diet plan', 'Yoga classes'],
    activeMembers: 120,
    isActive: true,
  },
  {
    id: '2',
    name: 'Standard',
    duration: 12,
    durationUnit: 'monthly',
    price: 2000,
    benefits: ['Gym access', 'Group classes', 'Locker'],
    activeMembers: 85,
    isActive: true,
  },
  {
    id: '3',
    name: 'Basic',
    duration: 1,
    durationUnit: 'monthly',
    price: 1000,
    benefits: ['Gym access', 'Locker'],
    activeMembers: 40,
    isActive: true,
  },
];

export default function MembershipsPage() {
  const [memberships, setMemberships] = useState<Membership[]>(mockMemberships);
  const [showModal, setShowModal] = useState(false);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Memberships</h1>
            <p className="text-gray-600 mt-2">Manage membership plans and versions.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all duration-300 transform hover:-translate-y-0.5"
          >
            + New Plan
          </button>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {memberships.map((membership) => (
            <Card
              key={membership.id}
              className="border-2 border-primary-200 transform hover:scale-105 transition-all"
              gradient
            >
              <div className="mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{membership.name}</h3>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    membership.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {membership.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <p className="text-3xl font-bold text-primary-600">
                  ₹{membership.price}
                  <span className="text-lg text-gray-600">/{membership.durationUnit}</span>
                </p>
              </div>

              <div className="border-t border-primary-200 pt-4 mb-4">
                <p className="text-sm text-gray-600 font-semibold mb-3">Benefits:</p>
                <ul className="space-y-2">
                  {membership.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-primary-600">✓</span> {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600">Active Members</p>
                <p className="text-2xl font-bold text-gray-900">{membership.activeMembers}</p>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
                Edit Plan
              </button>
            </Card>
          ))}
        </div>

        {/* Master Memberships Section */}
        <Card title="Master Membership Types" subtitle="Configure membership versions">
          <div className="space-y-3">
            {['Duration', 'Access', 'Premium Add-ons', 'Pricing Tiers'].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 rounded-lg bg-gray-50 hover:bg-primary-50 transition-colors cursor-pointer"
              >
                <span className="font-medium text-gray-900">{item}</span>
                <span className="text-primary-600">→</span>
              </div>
            ))}
          </div>
        </Card>

        {/* My Referral Section */}
        <Card title="Referral Program" subtitle="Track referrals and rewards">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary-50 to-teal-50">
              <p className="text-gray-600 text-sm">Total Referrals</p>
              <p className="text-3xl font-bold text-primary-600">24</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50">
              <p className="text-gray-600 text-sm">Successful Conversions</p>
              <p className="text-3xl font-bold text-blue-600">18</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50">
              <p className="text-gray-600 text-sm">Rewards Earned</p>
              <p className="text-3xl font-bold text-green-600">₹12,000</p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
