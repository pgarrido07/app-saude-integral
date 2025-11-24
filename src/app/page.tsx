'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Activity, 
  Utensils, 
  TrendingUp, 
  Target,
  Flame,
  Dumbbell,
  Apple,
  Calendar,
  ChevronRight,
  Plus,
  Award,
  Zap
} from 'lucide-react';

interface UserProfile {
  name: string;
  dailyCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  goal: string;
  workoutFrequency: number;
  bmi: number;
  bmiClass: string;
  bodyType: string;
}

interface DailyStats {
  caloriesConsumed: number;
  caloriesBurned: number;
  proteinConsumed: number;
  workoutsCompleted: number;
}

export default function HomePage() {
  const router = useRouter();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [dailyStats, setDailyStats] = useState<DailyStats>({
    caloriesConsumed: 0,
    caloriesBurned: 0,
    proteinConsumed: 0,
    workoutsCompleted: 0,
  });

  useEffect(() => {
    // Verificar se usuário completou onboarding
    const profile = localStorage.getItem('userProfile');
    if (!profile) {
      router.push('/onboarding');
      return;
    }

    setUserProfile(JSON.parse(profile));

    // Carregar estatísticas do dia (mock - em produção viria de API)
    const todayStats = localStorage.getItem('todayStats');
    if (todayStats) {
      setDailyStats(JSON.parse(todayStats));
    }
  }, [router]);

  if (!userProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  const caloriesRemaining = userProfile.dailyCalories - dailyStats.caloriesConsumed + dailyStats.caloriesBurned;
  const caloriesProgress = (dailyStats.caloriesConsumed / userProfile.dailyCalories) * 100;
  const proteinProgress = (dailyStats.proteinConsumed / userProfile.macros.protein) * 100;

  const goalLabels: Record<string, string> = {
    lose_weight: 'Perder Peso',
    maintain: 'Manter Peso',
    gain_muscle: 'Ganhar Massa',
    improve_health: 'Melhorar Saúde',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50/30 to-teal-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Olá, {userProfile.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Calorias Restantes */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Hoje</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {caloriesRemaining > 0 ? caloriesRemaining : 0}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Calorias restantes</p>
            <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-300"
                style={{ width: `${Math.min(caloriesProgress, 100)}%` }}
              />
            </div>
          </div>

          {/* Proteína */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                <Apple className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Meta</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {dailyStats.proteinConsumed}g
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">de {userProfile.macros.protein}g proteína</p>
            <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all duration-300"
                style={{ width: `${Math.min(proteinProgress, 100)}%` }}
              />
            </div>
          </div>

          {/* Treinos */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Semana</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {dailyStats.workoutsCompleted}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">de {userProfile.workoutFrequency} treinos</p>
            <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                style={{ width: `${(dailyStats.workoutsCompleted / userProfile.workoutFrequency) * 100}%` }}
              />
            </div>
          </div>

          {/* Objetivo */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 shadow-lg text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold mb-1">
              {goalLabels[userProfile.goal] || 'Seu Objetivo'}
            </h3>
            <p className="text-sm text-emerald-100">
              IMC: {userProfile.bmi} • {userProfile.bmiClass}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Registrar Refeição */}
          <Link href="/nutrition">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 cursor-pointer group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Utensils className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Registrar Refeição</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Adicione o que você comeu</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Plus className="w-4 h-4" />
                <span>Manual ou por foto</span>
              </div>
            </div>
          </Link>

          {/* Registrar Treino */}
          <Link href="/workouts">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 cursor-pointer group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Activity className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Registrar Treino</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Marque seus exercícios</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Plus className="w-4 h-4" />
                <span>Musculação ou cardio</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Today's Plan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Plano Alimentar */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Plano Alimentar de Hoje</h3>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {[
                { meal: 'Café da Manhã', calories: Math.round(userProfile.dailyCalories * 0.25), icon: '🌅' },
                { meal: 'Almoço', calories: Math.round(userProfile.dailyCalories * 0.35), icon: '🍽️' },
                { meal: 'Lanche', calories: Math.round(userProfile.dailyCalories * 0.15), icon: '🍎' },
                { meal: 'Jantar', calories: Math.round(userProfile.dailyCalories * 0.25), icon: '🌙' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{item.meal}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.calories} kcal</p>
                    </div>
                  </div>
                  <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Plano de Treino */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Treino de Hoje</h3>
              <Dumbbell className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">Treino Completo</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">45-60 minutos</p>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">Exercícios</span>
                  <span className="font-medium text-gray-900 dark:text-white">8-10</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">Séries por exercício</span>
                  <span className="font-medium text-gray-900 dark:text-white">3-4</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">Descanso</span>
                  <span className="font-medium text-gray-900 dark:text-white">60-90s</span>
                </div>
              </div>

              <Link href="/workouts">
                <button className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all">
                  Iniciar Treino
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Visão Geral do Progresso</h3>
            <Link href="/progress" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium text-sm flex items-center space-x-1">
              <span>Ver tudo</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
              <Award className="w-8 h-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">7</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Dias de sequência</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800">
              <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">-2kg</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Última semana</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800">
              <Flame className="w-8 h-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">2.5k</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Calorias queimadas</p>
            </div>

            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border border-emerald-200 dark:border-emerald-800">
              <Dumbbell className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">12</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Treinos completos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
