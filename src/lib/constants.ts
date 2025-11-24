// ============================================
// CONSTANTES E DADOS DO APLICATIVO
// ============================================

import { ActivityLevel, Goal, CardioType, CardioIntensity, MealType } from './types';

// Multiplicadores de Atividade (para cálculo de TDEE)
export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

// Labels de Nível de Atividade
export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentário (pouco ou nenhum exercício)',
  light: 'Levemente ativo (1-3 dias/semana)',
  moderate: 'Moderadamente ativo (3-5 dias/semana)',
  active: 'Muito ativo (6-7 dias/semana)',
  very_active: 'Extremamente ativo (atleta/trabalho físico)',
};

// Labels de Objetivos
export const GOAL_LABELS: Record<Goal, string> = {
  lose_weight: 'Perder peso',
  maintain: 'Manter peso',
  gain_muscle: 'Ganhar massa muscular',
  improve_health: 'Melhorar saúde geral',
};

// Ajustes Calóricos por Objetivo
export const GOAL_CALORIE_ADJUSTMENTS: Record<Goal, number> = {
  lose_weight: -500, // déficit de 500 kcal
  maintain: 0,
  gain_muscle: 300, // superávit de 300 kcal
  improve_health: 0,
};

// Labels de Tipos de Refeição
export const MEAL_TYPE_LABELS: Record<MealType, string> = {
  breakfast: 'Café da Manhã',
  lunch: 'Almoço',
  dinner: 'Jantar',
  snack: 'Lanche',
  supplement: 'Suplemento',
};

// Ícones de Tipos de Refeição
export const MEAL_TYPE_ICONS: Record<MealType, string> = {
  breakfast: '🌅',
  lunch: '🍽️',
  dinner: '🌙',
  snack: '🍎',
  supplement: '💊',
};

// Calorias Queimadas por Minuto (baseado em peso de 70kg)
export const CARDIO_CALORIES_PER_MIN: Record<CardioType, Record<CardioIntensity, number>> = {
  walking: {
    low: 3.5,
    moderate: 4.5,
    high: 5.5,
    very_high: 6.5,
  },
  running: {
    low: 8,
    moderate: 10,
    high: 12,
    very_high: 15,
  },
  cycling: {
    low: 5,
    moderate: 7,
    high: 10,
    very_high: 12,
  },
  stairs: {
    low: 7,
    moderate: 9,
    high: 11,
    very_high: 13,
  },
  hiit: {
    low: 10,
    moderate: 12,
    high: 15,
    very_high: 18,
  },
  swimming: {
    low: 6,
    moderate: 8,
    high: 11,
    very_high: 14,
  },
  elliptical: {
    low: 5,
    moderate: 7,
    high: 9,
    very_high: 11,
  },
  rowing: {
    low: 6,
    moderate: 8,
    high: 10,
    very_high: 13,
  },
};

// Labels de Intensidade de Cardio
export const CARDIO_INTENSITY_LABELS: Record<CardioIntensity, string> = {
  low: 'Baixa',
  moderate: 'Moderada',
  high: 'Alta',
  very_high: 'Muito Alta',
};

// Labels de Tipos de Cardio
export const CARDIO_TYPE_LABELS: Record<CardioType, string> = {
  walking: 'Caminhada',
  running: 'Corrida',
  cycling: 'Bicicleta',
  stairs: 'Escadas',
  hiit: 'HIIT',
  swimming: 'Natação',
  elliptical: 'Elíptico',
  rowing: 'Remada',
};

// Restrições Alimentares Comuns
export const COMMON_DIETARY_RESTRICTIONS = [
  'Vegetariano',
  'Vegano',
  'Sem Glúten',
  'Sem Lactose',
  'Sem Açúcar',
  'Low Carb',
  'Cetogênica',
  'Paleo',
  'Sem Soja',
  'Sem Nozes',
  'Halal',
  'Kosher',
];

// Lesões/Limitações Comuns
export const COMMON_INJURIES = [
  'Joelho',
  'Ombro',
  'Costas (lombar)',
  'Costas (cervical)',
  'Cotovelo',
  'Punho',
  'Tornozelo',
  'Quadril',
  'Nenhuma',
];

// Distribuição de Macros por Objetivo (%)
export const MACRO_DISTRIBUTION: Record<Goal, { protein: number; carbs: number; fat: number }> = {
  lose_weight: { protein: 35, carbs: 35, fat: 30 },
  maintain: { protein: 30, carbs: 40, fat: 30 },
  gain_muscle: { protein: 30, carbs: 45, fat: 25 },
  improve_health: { protein: 25, carbs: 45, fat: 30 },
};

// Períodos de Filtro
export const FILTER_PERIODS = [
  { value: 'day', label: 'Hoje' },
  { value: '3days', label: 'Últimos 3 dias' },
  { value: 'week', label: 'Última semana' },
  { value: 'month', label: 'Último mês' },
  { value: '5months', label: 'Últimos 5 meses' },
  { value: 'year', label: 'Último ano' },
] as const;

// Cores do Tema
export const THEME_COLORS = {
  primary: '#10b981', // verde esmeralda
  secondary: '#3b82f6', // azul
  accent: '#f59e0b', // laranja
  success: '#22c55e',
  warning: '#eab308',
  danger: '#ef4444',
  info: '#06b6d4',
  
  // Gradientes
  gradientPrimary: 'from-emerald-400 to-teal-600',
  gradientSecondary: 'from-blue-500 to-indigo-600',
  gradientAccent: 'from-orange-400 to-red-500',
};

// Mensagens Motivacionais
export const MOTIVATIONAL_MESSAGES = [
  'Você está indo muito bem! Continue assim! 💪',
  'Cada treino é um passo mais perto do seu objetivo! 🎯',
  'Sua dedicação está fazendo a diferença! 🌟',
  'Mantenha o foco, os resultados virão! 🔥',
  'Você é mais forte do que pensa! 💯',
  'Progresso, não perfeição! 📈',
  'Seu corpo agradece cada esforço! ❤️',
  'Transformação em andamento! 🚀',
];
