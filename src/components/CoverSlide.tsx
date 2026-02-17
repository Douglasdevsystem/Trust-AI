import { Brain } from 'lucide-react';

export function CoverSlide() {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      {/* Icon */}
      <div className="mb-6 sm:mb-8">
        <div className="bg-blue-500 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-lg">
          <Brain className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl mb-4 sm:mb-6 text-slate-900">
        TRUST AI
      </h1>

      {/* Subtitle */}
      <p className="text-base sm:text-lg md:text-xl text-center text-slate-600 mb-8 sm:mb-10 max-w-2xl px-4">
        Soluções inovadoras em IA para transformar o futuro do seu negócio
      </p>

      {/* Tech Tags */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 px-4">
        <div className="px-4 sm:px-5 py-2 bg-blue-500 rounded-full text-white text-sm sm:text-base">
          Machine Learning
        </div>
        <div className="px-4 sm:px-5 py-2 bg-green-500 rounded-full text-white text-sm sm:text-base">
          Deep Learning
        </div>
        <div className="px-4 sm:px-5 py-2 bg-orange-500 rounded-full text-white text-sm sm:text-base">
          NLP
        </div>
      </div>
    </div>
  );
}