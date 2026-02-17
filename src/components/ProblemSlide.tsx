import { UtensilsCrossed, Settings } from 'lucide-react';

export function ProblemSlide() {
  return (
    <div className="h-full bg-blue-600 p-4 sm:p-8 md:p-12 flex flex-col md:flex-row gap-6 md:gap-12 relative overflow-y-auto md:overflow-hidden">
      {/* Left Side */}
      <div className="flex-1 flex flex-col justify-center text-white">
        {/* Badge */}
        <div className="inline-block mb-6 md:mb-8">
          <div className="px-4 sm:px-6 py-2 bg-blue-500 rounded-full text-xs sm:text-sm uppercase tracking-wide">
            Nosso Conceito
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 md:mb-8 leading-tight">
          Gestão<br />
          Inteligente<br />
          baseada em<br />
          Confiança
        </h2>

        {/* Description */}
        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg">
          <p className="leading-relaxed">
            Inspirada no conceito financeiro de trust, nossa missão é assumir a responsabilidade 
            operacional dos sistemas de gestão, permitindo que restaurantes foquem no que 
            realmente importa: vender mais e operar melhor.
          </p>

          <p className="leading-relaxed">
            Cada restaurante possui uma rede neural própria, treinada de forma personalizada, 
            que supervisiona todos os aspectos operacionais.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex flex-col justify-center">
        <h3 className="text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6">Nosso Sistema</h3>
        
        <div>
          {/* Trust Eats Card */}
          <div className="bg-orange-500 p-6 sm:p-8 rounded-2xl text-white cursor-pointer hover:bg-orange-600 transition-colors">
            <div className="mb-4">
              <UtensilsCrossed className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={2.5} />
            </div>
            <h4 className="text-2xl sm:text-3xl mb-3">Trust Eats</h4>
            <p className="text-base sm:text-lg mb-4 opacity-95">
              Sistema de gestão inteligente de restaurantes
            </p>
            <div className="flex items-center gap-2 text-sm">
              <span>Clique para explorar</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}