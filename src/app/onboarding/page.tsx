'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Activity, 
  Target, 
  MapPin, 
  Calendar,
  Ruler,
  Weight,
  Heart,
  ChevronRight,
  ChevronLeft,
  Check
} from 'lucide-react';
import { 
  Gender, 
  ActivityLevel, 
  Goal, 
  WorkoutLocation,
  OnboardingData 
} from '@/lib/types';
import {
  ACTIVITY_LABELS,
  GOAL_LABELS,
  COMMON_DIETARY_RESTRICTIONS,
  COMMON_INJURIES
} from '@/lib/constants';
import {
  calculateBMR,
  calculateTDEE,
  calculateDailyCalories,
  calculateMacros,
  calculateBMI,
  classifyBMI,
  determineBodyType
} from '@/lib/utils-calc';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Form Data
  const [formData, setFormData] = useState<Partial<OnboardingData>>({
    dietaryRestrictions: [],
    injuries: [],
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: 'dietaryRestrictions' | 'injuries', item: string) => {
    setFormData(prev => {
      const currentArray = prev[field] || [];
      const newArray = currentArray.includes(item)
        ? currentArray.filter(i => i !== item)
        : [...currentArray, item];
      return { ...prev, [field]: newArray };
    });
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    // Calcular métricas
    if (formData.weight && formData.height && formData.age && formData.gender && formData.activityLevel && formData.goal) {
      const bmr = calculateBMR(formData.weight, formData.height, formData.age, formData.gender);
      const tdee = calculateTDEE(bmr, formData.activityLevel);
      const dailyCalories = calculateDailyCalories(tdee, formData.goal);
      const macros = calculateMacros(dailyCalories, formData.goal);
      const bmi = calculateBMI(formData.weight, formData.height);
      const bmiClass = classifyBMI(bmi);
      const bodyType = determineBodyType(formData.weight, formData.height, formData.measurements);

      // Salvar no localStorage (em produção, seria uma API)
      localStorage.setItem('userProfile', JSON.stringify({
        ...formData,
        bmr,
        tdee,
        dailyCalories,
        macros,
        bmi,
        bmiClass,
        bodyType,
        createdAt: new Date().toISOString(),
      }));

      // Redirecionar para dashboard
      router.push('/');
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name && formData.age && formData.gender;
      case 2:
        return formData.weight && formData.height;
      case 3:
        return formData.activityLevel && formData.goal;
      case 4:
        return formData.workoutFrequency && formData.hasGymAccess !== undefined && formData.workoutLocation;
      case 5:
        return true; // Opcional
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 mb-4 shadow-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Bem-vindo ao FitLife Pro
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Vamos conhecer você melhor para criar seu plano personalizado
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Passo {step} de {totalSteps}
            </span>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              {Math.round((step / totalSteps) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300 ease-out"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8">
          {/* Step 1: Dados Básicos */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dados Básicos</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Qual é o seu nome?
                </label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  placeholder="Digite seu nome"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Idade
                  </label>
                  <input
                    type="number"
                    value={formData.age || ''}
                    onChange={(e) => updateFormData('age', parseInt(e.target.value))}
                    placeholder="25"
                    min="10"
                    max="100"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Sexo
                  </label>
                  <select
                    value={formData.gender || ''}
                    onChange={(e) => updateFormData('gender', e.target.value as Gender)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  >
                    <option value="">Selecione</option>
                    <option value="male">Masculino</option>
                    <option value="female">Feminino</option>
                    <option value="other">Outro</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Medidas Corporais */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Medidas Corporais</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Peso (kg)
                  </label>
                  <div className="relative">
                    <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.weight || ''}
                      onChange={(e) => updateFormData('weight', parseFloat(e.target.value))}
                      placeholder="70"
                      step="0.1"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Altura (cm)
                  </label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.height || ''}
                      onChange={(e) => updateFormData('height', parseFloat(e.target.value))}
                      placeholder="170"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 border border-emerald-200 dark:border-emerald-800">
                <p className="text-sm text-emerald-800 dark:text-emerald-300">
                  <strong>Opcional:</strong> Você pode adicionar medidas detalhadas (cintura, quadril, braços, etc.) mais tarde no seu perfil.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Atividade e Objetivos */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Atividade e Objetivos</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Nível de Atividade Atual
                </label>
                <div className="space-y-2">
                  {Object.entries(ACTIVITY_LABELS).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => updateFormData('activityLevel', key as ActivityLevel)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        formData.activityLevel === key
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{label}</span>
                        {formData.activityLevel === key && (
                          <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Qual é o seu objetivo principal?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(GOAL_LABELS).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => updateFormData('goal', key as Goal)}
                      className={`px-4 py-4 rounded-lg border-2 transition-all ${
                        formData.goal === key
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      <span className="text-sm font-medium">{label}</span>
                      {formData.goal === key && (
                        <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mx-auto mt-2" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Treino */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Rotina de Treino</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quantos dias por semana você pode treinar?
                </label>
                <input
                  type="number"
                  value={formData.workoutFrequency || ''}
                  onChange={(e) => updateFormData('workoutFrequency', parseInt(e.target.value))}
                  placeholder="3"
                  min="1"
                  max="7"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Você tem acesso a academia?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => updateFormData('hasGymAccess', true)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      formData.hasGymAccess === true
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                        : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                    }`}
                  >
                    <span className="text-sm font-medium">Sim</span>
                  </button>
                  <button
                    onClick={() => updateFormData('hasGymAccess', false)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      formData.hasGymAccess === false
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                        : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                    }`}
                  >
                    <span className="text-sm font-medium">Não</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Onde você prefere treinar?
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'gym', label: 'Academia' },
                    { value: 'home', label: 'Casa' },
                    { value: 'both', label: 'Ambos' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => updateFormData('workoutLocation', option.value as WorkoutLocation)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        formData.workoutLocation === option.value
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{option.label}</span>
                        {formData.workoutLocation === option.value && (
                          <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Restrições e Preferências */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Preferências</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Restrições Alimentares (opcional)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {COMMON_DIETARY_RESTRICTIONS.map((restriction) => (
                    <button
                      key={restriction}
                      onClick={() => toggleArrayItem('dietaryRestrictions', restriction)}
                      className={`px-3 py-2 rounded-lg border-2 text-sm transition-all ${
                        formData.dietaryRestrictions?.includes(restriction)
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      {restriction}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Lesões ou Limitações (opcional)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {COMMON_INJURIES.map((injury) => (
                    <button
                      key={injury}
                      onClick={() => toggleArrayItem('injuries', injury)}
                      className={`px-3 py-2 rounded-lg border-2 text-sm transition-all ${
                        formData.injuries?.includes(injury)
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      {injury}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Quase lá!</strong> Essas informações nos ajudam a criar um plano mais personalizado para você.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                step === 1
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Voltar</span>
            </button>

            {step < totalSteps ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  isStepValid()
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                }`}
              >
                <span>Próximo</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                disabled={!isStepValid()}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  isStepValid()
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                }`}
              >
                <span>Finalizar</span>
                <Check className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
