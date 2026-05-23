// Types for the FitBoat application

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  membershipType: string;
  expiryDate: string;
  status: 'active' | 'inactive' | 'expired';
  balance: number;
  profileImage?: string;
}

export interface Membership {
  id: string;
  name: string;
  duration: number;
  durationUnit: 'daily' | 'monthly' | 'yearly';
  price: number;
  benefits: string[];
  activeMembers: number;
  isActive: boolean;
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  date: string;
  method: 'cash' | 'card' | 'upi' | 'check';
  status: 'completed' | 'pending' | 'failed';
  type: 'collection' | 'expense';
}

export interface DashboardMetrics {
  activeMembers: number;
  todayPlanExpiry: number;
  todayCollection: number;
  weekCollection: number;
  pendingBalance: number;
  todayRenewal: number;
  monthRenewal: number;
  memberPresent: number;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'trainer' | 'manager' | 'receptionist' | 'nutritionist';
  joinDate: string;
  salary?: number;
  isActive: boolean;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  targetMuscles: string[];
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  exercises: Exercise[];
  createdDate: string;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: string;
  duration?: number;
  description?: string;
}

export interface DietPlan {
  id: string;
  name: string;
  calories: number;
  macroprotein: number;
  macrocarbs: number;
  macrofats: number;
  meals: Meal[];
  createdDate: string;
}

export interface Meal {
  id: string;
  name: string;
  foodItems: string[];
  calories: number;
  time: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: 'website' | 'referral' | 'walkin' | 'social' | 'other';
  status: 'new' | 'contacted' | 'interested' | 'converted' | 'lost';
  createdDate: string;
  followUpDate?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'trainer' | 'member';
  avatar?: string;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}
