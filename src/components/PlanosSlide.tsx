import { Check, Sparkles, Zap, Crown } from 'lucide-react';

export function PlanosSlide() {
  const planos = [
    {
      nome: 'Basic',
      icone: Sparkles,
      cor: 'blue',
      mensalidade: 400,
      custoPorPedido: 1.00,
      destaque: false,
      features: [
        'Sistema de Gestão Completo',
        'Cardápio Digital Personalizado',
        'Pedidos Online (Web)',
        'Pagamento Integrado',
        'Relatórios Básicos',
        'Suporte por Email',
        'Até 1.500 pedidos/mês',
        '1 Restaurante'
      ]
    },
    {
      nome: 'Plus',
      icone: Zap,
      cor: 'green',
      mensalidade: 600,
      custoPorPedido: 1.00,
      destaque: true,
      features: [
        'Tudo do Basic +',
        'IA para Atendimento Automático',
        'Análise de Dados Avançada',
        'Gestão de Estoque Inteligente',
        'Previsão de Demanda',
        'Suporte Prioritário (Chat)',
        'Até 3.000 pedidos/mês',
        'Até 3 Restaurantes',
        'Integrações com iFood/Rappi'
      ]
    },
    {
      nome: 'Master',
      icone: Crown,
      cor: 'orange',
      mensalidade: 1000,
      custoPorPedido: 1.00,
      destaque: false,
      features: [
        'Tudo do Plus +',
        'Rede Neural Personalizada',
        'IA Preditiva Completa',
        'Automação Total de Processos',
        'Dashboard Executivo',
        'API Completa para Integrações',
        'Suporte 24/7 (Telefone)',
        'Pedidos Ilimitados',
        'Restaurantes Ilimitados',
        'Consultoria Estratégica Mensal',
        'Treinamento Personalizado'
      ]
    }
  ];

  return (
    <div className="h-full bg-gradient-to-br from-slate-900 to-slate-800 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-2 sm:mb-3">Nossos Planos</h2>
        <p className="text-base sm:text-lg md:text-xl text-slate-300">Escolha o plano ideal para o seu restaurante</p>
        <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-blue-500 via-green-500 to-orange-500 rounded-full mt-3 sm:mt-4 mx-auto"></div>
      </div>

      {/* Planos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto w-full pb-6 sm:pb-8">
        {planos.map((plano) => {
          const Icon = plano.icone;
          return (
            <div
              key={plano.nome}
              className={`bg-white rounded-2xl overflow-hidden shadow-xl transform transition-all hover:scale-105 ${
                plano.destaque ? 'ring-4 ring-green-500 relative' : ''
              }`}
            >
              {/* Badge de Destaque */}
              {plano.destaque && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10">
                  MAIS POPULAR
                </div>
              )}

              {/* Header do Card */}
              <div className={`bg-gradient-to-br from-${plano.cor}-600 to-${plano.cor}-700 p-6 text-white`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-3xl font-bold">{plano.nome}</h3>
                  <Icon className="w-10 h-10" />
                </div>
                
                <div className="mb-2">
                  <span className="text-5xl font-bold">R$ {plano.mensalidade}</span>
                  <span className="text-lg text-white/80">/mês</span>
                </div>
                
                <div className={`bg-white/20 backdrop-blur-sm rounded-lg p-3 mt-4`}>
                  <p className="text-sm text-white/90 mb-1">Taxa por pedido</p>
                  <p className="text-2xl font-bold">R$ {plano.custoPorPedido.toFixed(2)}</p>
                </div>
              </div>

              {/* Features */}
              <div className="p-6">
                <ul className="space-y-3">
                  {plano.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`min-w-5 min-h-5 w-5 h-5 rounded-full bg-${plano.cor}-100 flex items-center justify-center mt-0.5`}>
                        <Check className={`w-3 h-3 text-${plano.cor}-600`} />
                      </div>
                      <span className={`text-sm text-slate-700 ${
                        feature.includes('Tudo do') ? 'font-bold' : ''
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full mt-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-${plano.cor}-600 to-${plano.cor}-700 hover:from-${plano.cor}-700 hover:to-${plano.cor}-800 transition-all shadow-lg hover:shadow-xl`}
                >
                  Escolher {plano.nome}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Informações Adicionais */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto w-full mt-4">
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-white mb-2">100% Web</p>
            <p className="text-sm text-slate-300">Sem apps nativos necessários</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white mb-2">Sem Fidelidade</p>
            <p className="text-sm text-slate-300">Cancele quando quiser</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white mb-2">Implementação</p>
            <p className="text-sm text-slate-300">Setup em até 48h</p>
          </div>
        </div>
      </div>

      {/* Nota sobre comparação */}
      <div className="text-center mt-6 text-slate-400 text-sm max-w-2xl mx-auto">
        <p>
          💡 <strong>Comparado aos concorrentes</strong>: Em qualquer plano, você economiza significativamente.
          Enquanto o iFood cobra 18% sobre cada pedido, nosso modelo de taxa fixa garante previsibilidade e economia crescente.
        </p>
      </div>
    </div>
  );
}