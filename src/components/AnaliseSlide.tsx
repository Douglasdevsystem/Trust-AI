import { BarChart3, TrendingDown } from 'lucide-react';
import { useState } from 'react';
import { useTickets } from '../contexts/TicketContext';
import { AnaliseSimulacao } from './AnaliseSimulacao';

export function AnaliseSlide() {
  const { tickets } = useTickets(); // Buscar tickets do Context
  
  // Valores padrão dos tickets salvos - agora vindo do Context
  const ticketMinimo = tickets.minimo;
  const ticketMedio = tickets.medio;
  const ticketAlto = tickets.alto;
  const frete = tickets.frete;
  
  const pedidosEstimados = 1000;

  // Função para calcular análise de um ticket
  const calcularAnalise = (valorTicket: number) => {
    const ticketComFrete = valorTicket + frete;
    const receitaMensal = ticketComFrete * pedidosEstimados;
    
    // Planos TRUST AI - TODOS COM R$ 1,00 POR PEDIDO
    const custoBasic = 400 + (pedidosEstimados * 1.00);
    const custoPlus = 600 + (pedidosEstimados * 1.00);
    const custoMaster = 1000 + (pedidosEstimados * 1.00);
    
    // Calcular taxa percentual efetiva do TRUST AI sobre a receita
    const taxaBasic = (custoBasic / receitaMensal) * 100;
    const taxaPlus = (custoPlus / receitaMensal) * 100;
    const taxaMaster = (custoMaster / receitaMensal) * 100;
    
    // Concorrentes
    const custoIFood = receitaMensal * 0.18;
    const custoPede10 = receitaMensal * 0.14;
    const custoAnotaAi = receitaMensal * 0.12;

    return {
      ticketComFrete,
      receitaMensal,
      plataformas: [
        {
          nome: 'TRUST AI',
          tipo: 'Basic',
          taxa: `${taxaBasic.toFixed(2)}%`,
          taxaNumero: taxaBasic,
          custo: custoBasic,
          economia: custoIFood - custoBasic,
          destaque: true,
          plano: 'basic'
        },
        {
          nome: 'TRUST AI',
          tipo: 'Plus',
          taxa: `${taxaPlus.toFixed(2)}%`,
          taxaNumero: taxaPlus,
          custo: custoPlus,
          economia: custoIFood - custoPlus,
          destaque: true,
          plano: 'plus'
        },
        {
          nome: 'TRUST AI',
          tipo: 'Master',
          taxa: `${taxaMaster.toFixed(2)}%`,
          taxaNumero: taxaMaster,
          custo: custoMaster,
          economia: custoIFood - custoMaster,
          destaque: true,
          plano: 'master'
        },
        {
          nome: 'iFood',
          tipo: 'Percentual',
          taxa: '18%',
          taxaNumero: 18,
          custo: custoIFood,
          economia: custoIFood - custoBasic,
          economiaPlus: custoIFood - custoPlus,
          economiaMaster: custoIFood - custoMaster,
          destaque: false
        },
        {
          nome: 'Pede10',
          tipo: 'Percentual',
          taxa: '14%',
          taxaNumero: 14,
          custo: custoPede10,
          economia: custoPede10 - custoBasic,
          economiaPlus: custoPede10 - custoPlus,
          economiaMaster: custoPede10 - custoMaster,
          destaque: false
        },
        {
          nome: 'Anota Aí',
          tipo: 'Percentual',
          taxa: '12%',
          taxaNumero: 12,
          custo: custoAnotaAi,
          economia: custoAnotaAi - custoBasic,
          economiaPlus: custoAnotaAi - custoPlus,
          economiaMaster: custoAnotaAi - custoMaster,
          destaque: false
        }
      ]
    };
  };

  const analiseMinimo = calcularAnalise(ticketMinimo);
  const analiseMedio = calcularAnalise(ticketMedio);
  const analiseAlto = calcularAnalise(ticketAlto);

  // Análise do valor médio (média dos três tickets)
  const ticketMedioCalculado = (ticketMinimo + ticketMedio + ticketAlto) / 3;
  const analiseMedia = calcularAnalise(ticketMedioCalculado);

  // Componente de tabela reutilizável
  const TabelaComparacao = ({ titulo, analise, cor }: { titulo: string, analise: any, cor: string }) => (
    <div className="bg-white p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-2xl font-bold text-${cor}-700`}>{titulo}</h3>
        <div className="text-right">
          <p className="text-sm text-slate-600">Receita Mensal</p>
          <p className={`text-2xl font-bold text-${cor}-600`}>
            R$ {analise.receitaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-slate-500">
            ({pedidosEstimados.toLocaleString('pt-BR')} pedidos × R$ {analise.ticketComFrete.toFixed(2)})
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border-2 border-slate-200">
        <table className="w-full">
          <thead>
            <tr className={`bg-gradient-to-r from-${cor}-600 to-${cor}-700 text-white`}>
              <th className="px-4 py-3 text-left text-sm font-bold">Plataforma</th>
              <th className="px-4 py-3 text-left text-sm font-bold">Tipo</th>
              <th className="px-4 py-3 text-left text-sm font-bold">Taxa</th>
              <th className="px-4 py-3 text-right text-sm font-bold">Custo Mensal</th>
              <th className="px-4 py-3 text-right text-sm font-bold">Economia</th>
            </tr>
          </thead>
          <tbody>
            {analise.plataformas.map((plataforma: any, index: number) => (
              <tr 
                key={index}
                className={`border-b border-slate-200 ${
                  plataforma.destaque 
                    ? 'bg-green-50 hover:bg-green-100' 
                    : 'hover:bg-slate-50'
                }`}
              >
                <td className="px-4 py-3">
                  <span className={`text-sm font-bold ${
                    plataforma.destaque ? 'text-green-700' : 'text-slate-900'
                  }`}>
                    {plataforma.nome}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-600">{plataforma.tipo}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-medium ${
                    plataforma.destaque ? 'text-green-600' : 'text-slate-700'
                  }`}>
                    {plataforma.taxa}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`text-base font-bold ${
                    plataforma.destaque ? 'text-green-600' : 'text-red-600'
                  }`}>
                    R$ {plataforma.custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {plataforma.destaque ? (
                    <span className="text-xs font-medium text-green-700">Melhor ✓</span>
                  ) : (
                    <span className="text-sm font-bold text-green-600">
                      R$ {plataforma.economia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="h-full bg-gradient-to-br from-orange-600 to-orange-800 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white">Análise Comparativa</h2>
        </div>
        <p className="text-base sm:text-lg md:text-xl text-orange-100">TRUST AI vs. iFood - Comparação detalhada de custos</p>
        <div className="h-1 w-24 sm:w-32 bg-white rounded-full mt-2 sm:mt-3"></div>
      </div>

      {/* Informações Base */}
      <div className="bg-white p-5 rounded-2xl mb-6">
        <h3 className="text-xl text-slate-900 mb-3 font-bold">Cenário Base</h3>
        <div className="grid grid-cols-4 gap-3">
          <div className="p-3 bg-orange-50 border-2 border-orange-200 rounded-lg">
            <p className="text-xs text-slate-600 mb-1">Pedidos/Mês</p>
            <p className="text-xl font-bold text-orange-600">{pedidosEstimados.toLocaleString('pt-BR')}</p>
          </div>
          <div className="p-3 bg-blue-50 border-2 border-blue-200 rounded-lg">
            <p className="text-xs text-slate-600 mb-1">Ticket Mínimo</p>
            <p className="text-xl font-bold text-blue-600">R$ {(ticketMinimo + frete).toFixed(2)}</p>
          </div>
          <div className="p-3 bg-green-50 border-2 border-green-200 rounded-lg">
            <p className="text-xs text-slate-600 mb-1">Ticket Médio</p>
            <p className="text-xl font-bold text-green-600">R$ {(ticketMedio + frete).toFixed(2)}</p>
          </div>
          <div className="p-3 bg-purple-50 border-2 border-purple-200 rounded-lg">
            <p className="text-xs text-slate-600 mb-1">Ticket Alto</p>
            <p className="text-xl font-bold text-purple-600">R$ {(ticketAlto + frete).toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6 pb-8">
        {/* Análise Ticket Mínimo */}
        <TabelaComparacao 
          titulo="Ticket Mínimo" 
          analise={analiseMinimo} 
          cor="blue"
        />

        {/* Análise Ticket Médio */}
        <TabelaComparacao 
          titulo="Ticket Médio" 
          analise={analiseMedio} 
          cor="green"
        />

        {/* Análise Ticket Alto */}
        <TabelaComparacao 
          titulo="Ticket Alto" 
          analise={analiseAlto} 
          cor="purple"
        />

        {/* Análise Ticket Médio Calculado */}
        <TabelaComparacao 
          titulo="Ticket Médio Calculado" 
          analise={analiseMedia} 
          cor="orange"
        />

        {/* Resumo Geral */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Resumo de Economia com TRUST AI Basic (vs iFood 18%)</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm text-green-100 mb-1">Ticket Mínimo</p>
              <p className="text-2xl font-bold">
                R$ {(analiseMinimo.plataformas[3].economia).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-100 mt-1">economia/mês</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm text-green-100 mb-1">Ticket Médio</p>
              <p className="text-2xl font-bold">
                R$ {(analiseMedio.plataformas[3].economia).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-100 mt-1">economia/mês</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm text-green-100 mb-1">Ticket Alto</p>
              <p className="text-2xl font-bold">
                R$ {(analiseAlto.plataformas[3].economia).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-100 mt-1">economia/mês</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border-2 border-white/30">
              <p className="text-sm text-green-100 mb-1">Média Calculada</p>
              <p className="text-2xl font-bold">
                R$ {(analiseMedia.plataformas[3].economia).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-100 mt-1">economia/mês</p>
            </div>
          </div>
        </div>

        {/* Análise Final com Abate dos Valores Fixos */}
        <div className="bg-white p-6 rounded-2xl">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Análise Consolidada: Custo Real por Plano</h3>
          <p className="text-sm text-slate-600 mb-6">
            Valores considerando mensalidade fixa + taxa por pedido (1.000 pedidos/mês)
          </p>

          <div className="overflow-hidden rounded-xl border-2 border-slate-200">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                  <th className="px-4 py-3 text-left text-sm font-bold">Cenário</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Basic (R$ 400)</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Plus (R$ 600)</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Master (R$ 1.000)</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">iFood (18%)</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Melhor Economia</th>
                </tr>
              </thead>
              <tbody>
                {/* Ticket Mínimo */}
                <tr className="border-b border-slate-200 hover:bg-blue-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Ticket Mínimo</p>
                      <p className="text-xs text-slate-600">R$ {analiseMinimo.ticketComFrete.toFixed(2)} × 1.000 = R$ {analiseMinimo.receitaMensal.toLocaleString('pt-BR')}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMinimo.plataformas[0].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 400 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMinimo.plataformas[1].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 600 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMinimo.plataformas[2].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 1.000 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-red-600">
                      R$ {analiseMinimo.plataformas[3].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">18% da receita</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {analiseMinimo.plataformas[3].economia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">vs iFood (Basic)</p>
                  </td>
                </tr>

                {/* Ticket Médio */}
                <tr className="border-b border-slate-200 hover:bg-green-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Ticket Médio</p>
                      <p className="text-xs text-slate-600">R$ {analiseMedio.ticketComFrete.toFixed(2)} × 1.000 = R$ {analiseMedio.receitaMensal.toLocaleString('pt-BR')}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMedio.plataformas[0].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 400 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMedio.plataformas[1].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 600 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseMedio.plataformas[2].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 1.000 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-red-600">
                      R$ {analiseMedio.plataformas[3].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">18% da receita</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {analiseMedio.plataformas[3].economia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">vs iFood (Basic)</p>
                  </td>
                </tr>

                {/* Ticket Alto */}
                <tr className="border-b border-slate-200 hover:bg-purple-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Ticket Alto</p>
                      <p className="text-xs text-slate-600">R$ {analiseAlto.ticketComFrete.toFixed(2)} × 1.000 = R$ {analiseAlto.receitaMensal.toLocaleString('pt-BR')}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseAlto.plataformas[0].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 400 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseAlto.plataformas[1].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 600 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {analiseAlto.plataformas[2].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 1.000 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-red-600">
                      R$ {analiseAlto.plataformas[3].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">18% da receita</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {analiseAlto.plataformas[3].economia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">vs iFood (Basic)</p>
                  </td>
                </tr>

                {/* Média Calculada */}
                <tr className="border-b-2 border-slate-300 hover:bg-orange-50 bg-slate-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Média Calculada</p>
                      <p className="text-xs text-slate-600">R$ {analiseMedia.ticketComFrete.toFixed(2)} × 1.000 = R$ {analiseMedia.receitaMensal.toLocaleString('pt-BR')}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-lg font-bold text-green-600">
                      R$ {analiseMedia.plataformas[0].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 400 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-lg font-bold text-green-600">
                      R$ {analiseMedia.plataformas[1].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 600 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-lg font-bold text-green-600">
                      R$ {analiseMedia.plataformas[2].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">R$ 1.000 + R$ 1.000</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-lg font-bold text-red-600">
                      R$ {analiseMedia.plataformas[3].custo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">18% da receita</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-100">
                    <p className="text-lg font-bold text-green-700">
                      R$ {analiseMedia.plataformas[3].economia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">vs iFood (Basic)</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Insight Final */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-xl">
              <p className="text-xs text-blue-700 font-bold mb-1">PLANO BASIC</p>
              <p className="text-2xl font-bold text-blue-600">Melhor Custo</p>
              <p className="text-xs text-slate-600 mt-1">Ideal para operações menores</p>
            </div>
            <div className="bg-green-50 border-2 border-green-200 p-4 rounded-xl">
              <p className="text-xs text-green-700 font-bold mb-1">PLANO PLUS</p>
              <p className="text-2xl font-bold text-green-600">Melhor Custo-Benefício</p>
              <p className="text-xs text-slate-600 mt-1">IA + Automação + Economia</p>
            </div>
            <div className="bg-orange-50 border-2 border-orange-200 p-4 rounded-xl">
              <p className="text-xs text-orange-700 font-bold mb-1">PLANO MASTER</p>
              <p className="text-2xl font-bold text-orange-600">Máxima Performance</p>
              <p className="text-xs text-slate-600 mt-1">Recursos ilimitados + ROI</p>
            </div>
          </div>
        </div>

        {/* Simulação de Cenários no Tempo */}
        <AnaliseSimulacao />
      </div>
    </div>
  );
}