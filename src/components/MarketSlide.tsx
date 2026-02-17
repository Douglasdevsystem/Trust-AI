import { TrendingUp } from 'lucide-react';

export function MarketSlide() {
  return (
    <div className="h-full p-12 flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp className="w-8 h-8 text-emerald-500" />
        <h2 className="text-4xl">Oportunidade de Mercado</h2>
      </div>
      
      <div className="flex-1 flex flex-col justify-center gap-8">
        {/* TAM SAM SOM */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg">
            <div className="text-sm opacity-80 mb-2">TAM</div>
            <div className="text-4xl mb-2">$50B</div>
            <p className="text-sm opacity-90">Total Addressable Market</p>
            <p className="text-xs opacity-75 mt-2">Mercado global total</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg">
            <div className="text-sm opacity-80 mb-2">SAM</div>
            <div className="text-4xl mb-2">$12B</div>
            <p className="text-sm opacity-90">Serviceable Available Market</p>
            <p className="text-xs opacity-75 mt-2">Mercado que podemos alcançar</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-lg">
            <div className="text-sm opacity-80 mb-2">SOM</div>
            <div className="text-4xl mb-2">$1.5B</div>
            <p className="text-sm opacity-90">Serviceable Obtainable Market</p>
            <p className="text-xs opacity-75 mt-2">Meta realista em 5 anos</p>
          </div>
        </div>

        {/* Market Growth */}
        <div className="bg-slate-50 p-6 rounded-lg">
          <h3 className="text-xl mb-4">Crescimento do Mercado</h3>
          <div className="flex items-end justify-between gap-2 h-32">
            {[
              { year: '2024', value: 30 },
              { year: '2025', value: 45 },
              { year: '2026', value: 62 },
              { year: '2027', value: 78 },
              { year: '2028', value: 100 },
            ].map((item) => (
              <div key={item.year} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg" 
                     style={{ height: `${item.value}%` }}></div>
                <div className="text-sm">{item.year}</div>
              </div>
            ))}
          </div>
          <p className="text-center mt-4 text-slate-600">CAGR de 35% até 2028</p>
        </div>

        {/* Target Audience */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl mb-2">👥</div>
            <p className="text-sm text-slate-600">50M+ usuários potenciais</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🏢</div>
            <p className="text-sm text-slate-600">100K+ empresas alvo</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <p className="text-sm text-slate-600">Mercado global</p>
          </div>
        </div>
      </div>
    </div>
  );
}
