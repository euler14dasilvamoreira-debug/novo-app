// Tipos do aplicativo de saúde e emagrecimento

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  goal: 'perda' | 'ganho' | 'manutencao';
  targetWeight?: number;
  activityLevel: 'sedentario' | 'leve' | 'moderado' | 'intenso';
}

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portion: string;
  time: string;
  date: string;
}

export interface Workout {
  id: string;
  name: string;
  type: 'musculacao' | 'cardio' | 'yoga' | 'funcional';
  duration: number;
  caloriesBurned: number;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets?: number;
  reps?: string;
  duration?: number;
}

export interface ProgressEntry {
  date: string;
  weight: number;
  waist?: number;
  chest?: number;
  hips?: number;
}

export interface MealPlan {
  id: string;
  name: string;
  calories: number;
  meals: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    snacks: string[];
  };
}
