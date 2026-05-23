// Members management page

'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import Card from '@/components/Card';
import { Member } from '@/types';

const mockMembers: Member[] = [
  {
    id: '1',
    name: 'Raj Kumar',
    email: 'raj@example.com',
    phone: '+91-9876543210',
    joinDate: '2024-01-15',
    membershipType: 'Premium',
    expiryDate: '2026-06-15',
    status: 'active',
    balance: 0,
  },
  {
    id: '2',
    name: 'Priya Singh',
    email: 'priya@example.com',
    phone: '+91-9876543211',
    joinDate: '2024-02-20',
    membershipType: 'Standard',
    expiryDate: '2026-05-20',
    status: 'active',
    balance: 2000,
  },
  {
    id: '3',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91-9876543212',
    joinDate: '2023-12-10',
    membershipType: 'Basic',
    expiryDate: '2025-12-10',
    status: 'inactive',
    balance: 5000,
  },
];

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filteredMembers = members.filter((member) => {
    const matchesFilter =
      filter === 'all' || member.status === filter;
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Members</h1>
            <p className="text-gray-600 mt-2">Manage gym members and their details.</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg hover:shadow-elevated transition-all duration-300 transform hover:-translate-y-0.5"
          >
            + Add Member
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            title="Total Members"
            value={members.length}
            icon="👥"
            gradient
          />
          <Card
            title="Active"
            value={members.filter((m) => m.status === 'active').length}
            icon="✅"
          />
          <Card
            title="Inactive"
            value={members.filter((m) => m.status === 'inactive').length}
            icon="❌"
          />
        </div>

        {/* Filters */}
        <Card>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex gap-2">
              {(['all', 'active', 'inactive'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === f
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none"
            />
          </div>
        </Card>

        {/* Members List */}
        <div className="space-y-3">
          {filteredMembers.map((member) => (
            <Card
              key={member.id}
              className="hover:border-primary-300"
              onClick={() => alert(`View details for ${member.name}`)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                    {member.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-500">{member.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      member.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                  </span>
                  <p className="text-sm text-gray-600 mt-2">{member.membershipType}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Expires</p>
                  <p className="font-semibold text-gray-900">{member.expiryDate}</p>
                  {member.balance > 0 && (
                    <p className="text-sm text-red-600 font-semibold mt-1">
                      ₹{member.balance.toLocaleString()} pending
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-gray-500">No members found</p>
          </Card>
        )}
      </div>
    </Layout>
  );
}
