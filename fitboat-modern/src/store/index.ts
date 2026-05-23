// Global state management using Zustand

import { create } from 'zustand';
import { User, Member, Membership } from '@/types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  members: Member[];
  memberships: Membership[];
  
  // Auth actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  
  // Member actions
  setMembers: (members: Member[]) => void;
  addMember: (member: Member) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  
  // Membership actions
  setMemberships: (memberships: Membership[]) => void;
  addMembership: (membership: Membership) => void;
  updateMembership: (id: string, membership: Partial<Membership>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuthenticated: false,
  members: [],
  memberships: [],
  
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  login: async (email: string, password: string) => {
    // Mock login - replace with actual API call
    const mockUser: User = {
      id: '1',
      name: 'Admin',
      email,
      phone: '+91-9876543210',
      role: 'admin',
    };
    set({ user: mockUser, isAuthenticated: true });
  },
  
  logout: () => set({ user: null, isAuthenticated: false, members: [], memberships: [] }),
  
  setMembers: (members) => set({ members }),
  
  addMember: (member) => set((state) => ({
    members: [...state.members, member],
  })),
  
  updateMember: (id, member) => set((state) => ({
    members: state.members.map((m) => m.id === id ? { ...m, ...member } : m),
  })),
  
  deleteMember: (id) => set((state) => ({
    members: state.members.filter((m) => m.id !== id),
  })),
  
  setMemberships: (memberships) => set({ memberships }),
  
  addMembership: (membership) => set((state) => ({
    memberships: [...state.memberships, membership],
  })),
  
  updateMembership: (id, membership) => set((state) => ({
    memberships: state.memberships.map((m) => m.id === id ? { ...m, ...membership } : m),
  })),
}));
