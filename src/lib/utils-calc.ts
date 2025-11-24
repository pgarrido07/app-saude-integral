// ============================================
// FUNÇÕES UTILITÁRIAS DE CÁLCULO
// ============================================

import { 
  Gender, 
  ActivityLevel, 
  Goal, 
  CardioType, 
  CardioIntensity,
  UserProfile,
  BodyType 
} from './types';
import { 
  ACTIVITY_MULTIPLIERS, 
  GOAL_CALORIE_ADJUSTMENTS, 
  MACRO_DISTRIBUTION,
  CARDIO_CALORIES_PER_MIN 
} from './constants';

// ============================================
// CÁLCULOS DE METABOLISMO E CALORIAS
// ============================================

/**
 * Calcula a Taxa Metabólica Basal (TMB) usando a fórmula de Mifflin-St Jeor
 */
export function calculateBMR(weight: number, height: number, age: number, gender: Gender): number {
  // Fórmula de Mifflin-St Jeor
  const baseBMR = (10 * weight) + (6.25 * height) - (5 * age);
  
  if (gender === 'male') {
    return baseBMR + 5;
  } else if (gender === 'female') {
    return baseBMR - 161;
  } else {
    // Para 'other', usa a média
    return baseBMR - 78;
  }
}

/**
 * Calcula o Gasto Energético Diário Total (TDEE)
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

/**
 * Calcula as calorias diárias recomendadas baseado no objetivo
 */
export function calculateDailyCalories(tdee: number, goal: Goal): number {
  return Math.round(tdee + GOAL_CALORIE_ADJUSTMENTS[goal]);
}

/**
 * Calcula a distribuição de macronutrientes
 */
export function calculateMacros(dailyCalories: number, goal: Goal) {
  const distribution = MACRO_DISTRIBUTION[goal];
  
  const proteinCalories = (dailyCalories * distribution.protein) / 100;
  const carbsCalories = (dailyCalories * distribution.carbs) / 100;
  const fatCalories = (dailyCalories * distribution.fat) / 100;
  
  return {
    protein: Math.round(proteinCalories / 4), // 4 cal/g
    carbs: Math.round(carbsCalories / 4), // 4 cal/g
    fat: Math.round(fatCalories / 9), // 9 cal/g
  };
}

/**
 * Calcula o IMC (Índice de Massa Corporal)
 */
export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
}

/**
 * Classifica o IMC
 */
export function classifyBMI(bmi: number): string {
  if (bmi < 18.5) return 'Abaixo do peso';
  if (bmi < 25) return 'Peso normal';
  if (bmi < 30) return 'Sobrepeso';
  if (bmi < 35) return 'Obesidade grau I';
  if (bmi < 40) return 'Obesidade grau II';
  return 'Obesidade grau III';
}

/**
 * Determina o biotipo corporal baseado em medidas e características
 */
export function determineBodyType(
  weight: number,
  height: number,
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
  }
): BodyType {
  const bmi = calculateBMI(weight, height);
  
  // Análise simplificada baseada em IMC e proporções
  if (measurements?.waist && measurements?.hips) {
    const waistHipRatio = measurements.waist / measurements.hips;
    
    if (bmi < 20 && waistHipRatio < 0.85) {
      return 'ectomorph'; // Magro, dificuldade em ganhar peso
    } else if (bmi >= 20 && bmi < 25 && waistHipRatio >= 0.85 && waistHipRatio < 0.95) {
      return 'mesomorph'; // Atlético, facilidade em ganhar músculo
    } else if (bmi >= 25 || waistHipRatio >= 0.95) {
      return 'endomorph'; // Tendência a acumular gordura
    }
  }
  
  // Fallback baseado apenas em IMC
  if (bmi < 20) return 'ectomorph';
  if (bmi >= 20 && bmi < 25) return 'mesomorph';
  if (bmi >= 25) return 'endomorph';
  
  return 'mixed';
}

// ============================================
// CÁLCULOS DE CARDIO E EXERCÍCIOS
// ============================================

/**
 * Calcula calorias queimadas em atividade cardio
 */
export function calculateCardioCalories(
  type: CardioType,
  duration: number, // minutos
  intensity: CardioIntensity,
  userWeight: number // kg
): number {
  const baseCaloriesPerMin = CARDIO_CALORIES_PER_MIN[type][intensity];
  
  // Ajusta baseado no peso do usuário (base é 70kg)
  const weightFactor = userWeight / 70;
  const adjustedCaloriesPerMin = baseCaloriesPerMin * weightFactor;
  
  return Math.round(adjustedCaloriesPerMin * duration);
}

/**
 * Calcula o volume total de treino (peso x reps x sets)
 */
export function calculateWorkoutVolume(
  exercises: Array<{
    sets: Array<{ reps: number; weight?: number }>;
  }>
): number {
  let totalVolume = 0;
  
  exercises.forEach(exercise => {
    exercise.sets.forEach(set => {
      if (set.weight) {
        totalVolume += set.reps * set.weight;
      }
    });
  });
  
  return Math.round(totalVolume);
}

/**
 * Estima calorias queimadas em treino de musculação
 */
export function calculateStrengthTrainingCalories(
  duration: number, // minutos
  userWeight: number, // kg
  intensity: 'light' | 'moderate' | 'intense' = 'moderate'
): number {
  // Valores médios de calorias por minuto baseado em intensidade
  const caloriesPerMinBase = {
    light: 3,
    moderate: 5,
    intense: 7,
  };
  
  const weightFactor = userWeight / 70;
  const caloriesPerMin = caloriesPerMinBase[intensity] * weightFactor;
  
  return Math.round(caloriesPerMin * duration);
}

// ============================================
// CÁLCULOS DE PROGRESSO E ESTATÍSTICAS
// ============================================

/**
 * Calcula a média de um array de números
 */
export function calculateAverage(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  return Math.round(sum / numbers.length);
}

/**
 * Calcula a variação percentual entre dois valores
 */
export function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return 0;
  return Number((((newValue - oldValue) / oldValue) * 100).toFixed(1));
}

/**
 * Calcula a frequência de treinos (%)
 */
export function calculateWorkoutFrequency(
  completedWorkouts: number,
  plannedWorkouts: number
): number {
  if (plannedWorkouts === 0) return 0;
  return Math.round((completedWorkouts / plannedWorkouts) * 100);
}

// ============================================
// FORMATAÇÃO E UTILITÁRIOS
// ============================================

/**
 * Formata data para exibição
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/**
 * Formata data e hora para exibição
 */
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Formata número com separador de milhares
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('pt-BR').format(num);
}

/**
 * Calcula diferença em dias entre duas datas
 */
export function daysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

/**
 * Obtém data de início baseado no período
 */
export function getStartDateFromPeriod(period: string): Date {
  const now = new Date();
  const startDate = new Date(now);
  
  switch (period) {
    case 'day':
      return startDate;
    case '3days':
      startDate.setDate(now.getDate() - 3);
      return startDate;
    case 'week':
      startDate.setDate(now.getDate() - 7);
      return startDate;
    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      return startDate;
    case '5months':
      startDate.setMonth(now.getMonth() - 5);
      return startDate;
    case 'year':
      startDate.setFullYear(now.getFullYear() - 1);
      return startDate;
    default:
      return startDate;
  }
}
