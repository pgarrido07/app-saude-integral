'use client';

export default function NutritionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50/30 to-red-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Alimentação
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Módulo 2 será implementado em breve
          </p>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 animate-pulse">
            <span className="text-4xl">🍽️</span>
          </div>
        </div>
      </div>
    </div>
  );
}
