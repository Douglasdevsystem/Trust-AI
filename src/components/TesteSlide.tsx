import { Rocket, TrendingUp, DollarSign, Calendar, CheckCircle2, Sparkles, ArrowRight, Clock, Shield } from 'lucide-react';

export function TesteSlide() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="max-w-6xl w-full py-6 sm:py-0">
        {/* Badge de Oferta */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-slate-900 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg animate-pulse">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-bold text-xs sm:text-sm">OFERTA EXCLUSIVA DE LANÇAMENTO</span>
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        {/* Título Principal */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6">
            Experimente Agora!
          </h2>
          <p className="text-xl sm:text-2xl md:text-3xl text-blue-100 mb-3 sm:mb-4">
            Teste o TRUST AI por <span className="text-yellow-400 font-bold">2 dias</span>
          </p>
          <p className="text-base sm:text-lg md:text-xl text-blue-200">
            Sem mensalidade, sem compromisso, sem risco
          </p>
        </div>

        {/* Card Principal da Oferta */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 mb-6 sm:mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            {/* Lado Esquerdo - Preço e Oferta */}
            <div className="text-center md:text-left">
              <div className="inline-block bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full mb-6">
                <span className="text-sm font-bold">TESTE GRÁTIS - SEM MENSALIDADE</span>
              </div>
              
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Apenas
              </h3>
              
              <div className="flex items-baseline justify-center md:justify-start gap-2 mb-6">
                <span className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  R$ 1,50
                </span>
                <span className="text-3xl text-slate-600">/pedido</span>
              </div>

              <div className="flex items-center gap-2 text-slate-600 mb-8 justify-center md:justify-start">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-lg">Válido por 2 dias completos</span>
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-6">
                <p className="text-sm text-slate-700 mb-3">
                  <span className="font-bold text-blue-600">Comparação de Custo:</span>
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">iFood (18%):</span>
                    <span className="font-bold text-red-600">R$ 10,26/pedido</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">TRUST AI Teste:</span>
                    <span className="font-bold text-green-600">R$ 1,50/pedido</span>
                  </div>
                  <div className="border-t-2 border-blue-200 pt-2 flex justify-between items-center">
                    <span className="font-bold text-slate-900">Você economiza:</span>
                    <span className="text-2xl font-bold text-green-600">85%</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white text-xl font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3">
                <Rocket className="w-6 h-6" />
                Começar Teste Agora
                <ArrowRight className="w-6 h-6" />
              </button>

              <div className="mt-4 text-center">
                <p className="text-sm text-slate-600 mb-2">Entre em contato para ativar:</p>
                <a 
                  href="https://wa.me/555381013248" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-bold text-lg"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  +55 (53) 8101-3248
                </a>
              </div>
            </div>

            {/* Lado Direito - Benefícios */}
            <div>
              <h4 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-7 h-7 text-green-600" />
                O que você ganha no teste:
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Acesso Completo à Plataforma</p>
                    <p className="text-sm text-slate-600">Todos os recursos, cardápio digital, gestão de pedidos e relatórios</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">IA Personalizada Ativa</p>
                    <p className="text-sm text-slate-600">Neural Network aprende o comportamento do seu restaurante em tempo real</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-orange-50 p-4 rounded-xl">
                  <DollarSign className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Economia Real Comprovada</p>
                    <p className="text-sm text-slate-600">Veja na prática quanto você economiza em 2 dias de operação</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-purple-50 p-4 rounded-xl">
                  <Shield className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Suporte Dedicado</p>
                    <p className="text-sm text-slate-600">Equipe técnica acompanha sua operação durante todo o teste</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-yellow-50 p-4 rounded-xl border-2 border-yellow-300">
                  <Clock className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Sem Compromisso</p>
                    <p className="text-sm text-slate-600">Após os 2 dias, você decide se quer continuar ou não</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simulação de Economia */}
        <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-6 md:p-8">
          <h4 className="text-2xl font-bold text-white mb-6 text-center">
            Simulação de Economia no Período de Teste
          </h4>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
              <p className="text-sm text-blue-100 mb-2">50 pedidos/dia (100 total)</p>
              <p className="text-4xl font-bold text-white mb-1">R$ 150</p>
              <p className="text-xs text-blue-200">Custo teste TRUST AI</p>
              <div className="mt-3 pt-3 border-t border-white/30">
                <p className="text-sm text-green-300 font-bold">vs R$ 1.026 no iFood</p>
                <p className="text-xs text-white">Economia: R$ 876</p>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center border-2 border-yellow-400">
              <p className="text-sm text-blue-100 mb-2">100 pedidos/dia (200 total)</p>
              <p className="text-4xl font-bold text-yellow-300 mb-1">R$ 300</p>
              <p className="text-xs text-blue-200">Custo teste TRUST AI</p>
              <div className="mt-3 pt-3 border-t border-white/30">
                <p className="text-sm text-green-300 font-bold">vs R$ 2.052 no iFood</p>
                <p className="text-xs text-white">Economia: R$ 1.752</p>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
              <p className="text-sm text-blue-100 mb-2">200 pedidos/dia (400 total)</p>
              <p className="text-4xl font-bold text-white mb-1">R$ 600</p>
              <p className="text-xs text-blue-200">Custo teste TRUST AI</p>
              <div className="mt-3 pt-3 border-t border-white/30">
                <p className="text-sm text-green-300 font-bold">vs R$ 4.104 no iFood</p>
                <p className="text-xs text-white">Economia: R$ 3.504</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center mt-8">
          <p className="text-xl text-white mb-4">
            💡 <span className="font-bold">Dica:</span> Quanto mais pedidos, maior a economia que você comprova!
          </p>
          <p className="text-blue-200">
            Não perca essa oportunidade de testar a revolução na gestão de restaurantes
          </p>
        </div>
      </div>
    </div>
  );
}