import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types para o banco de dados
export type UserProfile = {
  id: string;
  email: string;
  name: string;
  weight: number;
  target_weight: number;
  height: number;
  age: number;
  goal: string;
  daily_calories: number;
  created_at: string;
  updated_at: string;
};

export type Meal = {
  id: string;
  user_id: string;
  meal_type: 'cafe' | 'almoco' | 'lanche' | 'jantar';
  items: string[];
  calories: number;
  date: string;
  created_at: string;
};

export type Workout = {
  id: string;
  user_id: string;
  name: string;
  type: string;
  duration: number;
  calories_burned: number;
  exercises: string[];
  date: string;
  created_at: string;
};

export type Progress = {
  id: string;
  user_id: string;
  weight: number;
  waist: number;
  hip: number;
  chest: number;
  arm: number;
  date: string;
  created_at: string;
};
