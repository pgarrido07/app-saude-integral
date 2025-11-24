// ============================================
// TIPOS COMPLETOS DO APLICATIVO DE SAÚDE
// ============================================

// Tipos de Usuário e Perfil
export type Gender = 'male' | 'female' | 'other';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Goal = 'lose_weight' | 'maintain' | 'gain_muscle' | 'improve_health';
export type BodyType = 'ectomorph' | 'mesomorph' | 'endomorph' | 'mixed';
export type WorkoutLocation = 'gym' | 'home' | 'both';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  weight: number; // kg
  height: number; // cm
  activityLevel: ActivityLevel;
  goal: Goal;
  bodyType?: BodyType;
  workoutLocation: WorkoutLocation;
  workoutFrequency: number; // dias por semana
  hasGymAccess: boolean;
  dietaryRestrictions: string[];
  measurements?: BodyMeasurements;
  photos?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BodyMeasurements {
  chest?: number; // cm
  waist?: number;
  hips?: number;
  arms?: number;
  thighs?: number;
  calves?: number;
  shoulders?: number;
  neck?: number;
}

// Tipos de Alimentação
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'supplement';

export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  serving: string;
  servingSize: number; // g
}

export interface MealEntry {
  id: string;
  userId: string;
  date: Date;
  mealType: MealType;
  foods: {
    food: Food;
    quantity: number;
    totalCalories: number;
  }[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  photoUrl?: string;
  notes?: string;
  createdAt: Date;
}

// Tipos de Exercícios
export type ExerciseCategory = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'cardio' | 'functional';
export type ExerciseType = 'machine' | 'free_weight' | 'bodyweight' | 'cardio' | 'functional';
export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'biceps' | 'triceps' | 'abs' | 'glutes' | 'calves' | 'forearms';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  type: ExerciseType;
  muscleGroups: MuscleGroup[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  videoUrl?: string;
  imageUrl?: string;
  isGymOnly: boolean;
  canDoAtHome: boolean;
}

export interface WorkoutSet {
  setNumber: number;
  reps: number;
  weight?: number; // kg
  duration?: number; // segundos (para isométricos)
  completed: boolean;
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: WorkoutSet[];
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  date: Date;
  exercises: WorkoutExercise[];
  duration: number; // minutos
  totalVolume: number; // kg total levantado
  caloriesBurned: number;
  notes?: string;
  completed: boolean;
  createdAt: Date;
}

// Tipos de Cardio
export type CardioType = 'walking' | 'running' | 'cycling' | 'stairs' | 'hiit' | 'swimming' | 'elliptical' | 'rowing';
export type CardioIntensity = 'low' | 'moderate' | 'high' | 'very_high';

export interface CardioSession {
  id: string;
  userId: string;
  date: Date;
  type: CardioType;
  duration: number; // minutos
  distance?: number; // km
  intensity: CardioIntensity;
  avgHeartRate?: number;
  caloriesBurned: number;
  notes?: string;
  createdAt: Date;
}

// Tipos de Planos
export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  description: string;
  daysPerWeek: number;
  weeks: WorkoutWeek[];
  createdAt: Date;
  isActive: boolean;
}

export interface WorkoutWeek {
  weekNumber: number;
  days: WorkoutDay[];
}

export interface WorkoutDay {
  dayNumber: number;
  name: string; // ex: "Peito e Tríceps"
  exercises: {
    exercise: Exercise;
    sets: number;
    reps: string; // ex: "8-12" ou "15"
    restTime: number; // segundos
  }[];
  isRestDay: boolean;
}

export interface MealPlan {
  id: string;
  userId: string;
  name: string;
  dailyCalories: number;
  dailyProtein: number;
  dailyCarbs: number;
  dailyFat: number;
  meals: {
    mealType: MealType;
    targetCalories: number;
    suggestions: string[];
  }[];
  createdAt: Date;
  isActive: boolean;
}

// Tipos de Progresso e Métricas
export interface WeightEntry {
  id: string;
  userId: string;
  date: Date;
  weight: number;
  bodyFat?: number; // %
  muscleMass?: number; // kg
  notes?: string;
}

export interface ProgressMetrics {
  period: 'day' | '3days' | 'week' | 'month' | '5months' | 'year';
  startDate: Date;
  endDate: Date;
  weightChange: number;
  avgCaloriesConsumed: number;
  avgCaloriesBurned: number;
  totalWorkouts: number;
  totalVolume: number;
  workoutFrequency: number; // %
}

export interface DailyStats {
  date: Date;
  caloriesConsumed: number;
  caloriesBurned: number;
  caloriesNet: number;
  proteinConsumed: number;
  carbsConsumed: number;
  fatConsumed: number;
  workoutsCompleted: number;
  cardioMinutes: number;
  weight?: number;
}

// Tipos de Onboarding
export interface OnboardingData {
  // Dados Básicos
  name: string;
  age: number;
  gender: Gender;
  weight: number;
  height: number;
  
  // Atividade e Objetivos
  activityLevel: ActivityLevel;
  goal: Goal;
  workoutFrequency: number;
  hasGymAccess: boolean;
  workoutLocation: WorkoutLocation;
  
  // Restrições e Preferências
  dietaryRestrictions: string[];
  injuries?: string[];
  experience?: 'beginner' | 'intermediate' | 'advanced';
  
  // Medidas Corporais (opcional)
  measurements?: BodyMeasurements;
  
  // Fotos (opcional)
  photos?: string[];
  
  // Histórico (opcional)
  previousWorkoutHistory?: string;
}

// Tipos de Filtros e Busca
export interface ExerciseFilters {
  category?: ExerciseCategory;
  type?: ExerciseType;
  muscleGroup?: MuscleGroup;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  location?: 'gym' | 'home';
  search?: string;
}

export interface DateFilter {
  period: 'day' | '3days' | 'week' | 'month' | '5months' | 'year';
  startDate?: Date;
  endDate?: Date;
}

// Tipos de Notificações e Lembretes
export interface Reminder {
  id: string;
  userId: string;
  type: 'meal' | 'workout' | 'water' | 'weight';
  time: string; // HH:mm
  enabled: boolean;
  message: string;
}

// Tipos de Conquistas
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress: number; // 0-100
  target: number;
}
