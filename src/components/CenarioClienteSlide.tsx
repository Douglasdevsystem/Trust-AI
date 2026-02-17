import { TrendingUp, AlertCircle, DollarSign, Users, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export function CenarioClienteSlide() {
  // Gastos Fixos Mensais do Cliente
  const [gastosFixos, setGastosFixos] = useState({
    funcionarios: 7000,
    outros: 3000
  });

  // Cenário de Vendas Atual
  const [cenarioAtual, setCenarioAtual] = useState({
    pedidosMes: 1000,
    ticketMedio: 50,
    frete: 7,
    plataformaUsada: 'iFood', // iFood, Pede10, Anota Aí
    taxaPlataforma: 0.18 // 18%
  });

  const totalGastosFixos = gastosFixos.funcionarios + gastosFixos.outros;
  const ticketComFrete = cenarioAtual.ticketMedio + cenarioAtual.frete;
  const receitaBrutaMensal = ticketComFrete * cenarioAtual.pedidosMes;
  const custoPlataformaAtual = receitaBrutaMensal * cenarioAtual.taxaPlataforma;
  const receitaLiquidaMensal = receitaBrutaMensal - custoPlataformaAtual;
  const lucroOperacional = receitaLiquidaMensal - totalGastosFixos;
  
  // Simulação com TRUST AI - VALORES ATUALIZADOS
  const custoTrustAIBasic = 400 + (cenarioAtual.pedidosMes * 1.00);
  const custoTrustAIPlus = 600 + (cenarioAtual.pedidosMes * 1.00);
  const custoTrustAIMaster = 1000 + (cenarioAtual.pedidosMes * 1.00);
  
  const receitaLiquidaComBasic = receitaBrutaMensal - custoTrustAIBasic;
  const receitaLiquidaComPlus = receitaBrutaMensal - custoTrustAIPlus;
  const receitaLiquidaComMaster = receitaBrutaMensal - custoTrustAIMaster;
  
  const lucroComBasic = receitaLiquidaComBasic - totalGastosFixos;
  const lucroComPlus = receitaLiquidaComPlus - totalGastosFixos;
  const lucroComMaster = receitaLiquidaComMaster - totalGastosFixos;
  
  const economiaBasic = custoPlataformaAtual - custoTrustAIBasic;
  const economiaPlus = custoPlataformaAtual - custoTrustAIPlus;
  const economiaMaster = custoPlataformaAtual - custoTrustAIMaster;

  const plataformas = {
    iFood: { nome: 'iFood', taxa: 0.18, label: '18%' },
    Pede10: { nome: 'Pede10', taxa: 0.14, label: '14%' },
    AnotaAi: { nome: 'Anota Aí', taxa: 0.12, label: '12%' }
  };

  return (
    <div className="h-full bg-gradient-to-br from-blue-600 to-blue-800 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white">Cenário do Cliente Hoje</h2>
        </div>
        <p className="text-base sm:text-lg md:text-xl text-blue-100">Simule seu cenário atual e compare com o TRUST AI</p>
        <div className="h-1 w-24 sm:w-32 bg-white rounded-full mt-2 sm:mt-3"></div>
      </div>

      <div className="space-y-6 pb-8">
        {/* Gastos Fixos Mensais */}
        <div className="bg-white p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-slate-900">Gastos Fixos Mensais</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Funcionários</label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">R$</span>
                <input
                  type="number"
                  value={gastosFixos.funcionarios}
                  onChange={(e) => setGastosFixos({ ...gastosFixos, funcionarios: Number(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg text-lg font-bold text-blue-600 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Outros Gastos</label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">R$</span>
                <input
                  type="number"
                  value={gastosFixos.outros}
                  onChange={(e) => setGastosFixos({ ...gastosFixos, outros: Number(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg text-lg font-bold text-blue-600 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-xl text-white">
              <p className="text-sm text-blue-100 mb-1">Total Gastos Fixos</p>
              <p className="text-3xl font-bold">
                R$ {totalGastosFixos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        {/* Cenário de Vendas Atual */}
        <div className="bg-white p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="w-6 h-6 text-green-600" />
            <h3 className="text-2xl font-bold text-slate-900">Cenário de Vendas Atual</h3>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4 mb-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Pedidos/Mês</label>
              <input
                type="number"
                value={cenarioAtual.pedidosMes}
                onChange={(e) => setCenarioAtual({ ...cenarioAtual, pedidosMes: Number(e.target.value) })}
                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg text-lg font-bold text-green-600 focus:outline-none focus:border-green-500"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Ticket Médio (R$)</label>
              <input
                type="number"
                value={cenarioAtual.ticketMedio}
                onChange={(e) => setCenarioAtual({ ...cenarioAtual, ticketMedio: Number(e.target.value) })}
                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg text-lg font-bold text-green-600 focus:outline-none focus:border-green-500"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Frete Médio (R$)</label>
              <input
                type="number"
                value={cenarioAtual.frete}
                onChange={(e) => setCenarioAtual({ ...cenarioAtual, frete: Number(e.target.value) })}
                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg text-lg font-bold text-green-600 focus:outline-none focus:border-green-500"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-slate-600 font-medium">Plataforma Atual</label>
              <select
                value={cenarioAtual.plataformaUsada}
                onChange={(e) => {
                  const plat = plataformas[e.target.value as keyof typeof plataformas];
                  setCenarioAtual({ 
                    ...cenarioAtual, 
                    plataformaUsada: e.target.value,
                    taxaPlataforma: plat.taxa
                  });
                }}
                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg text-lg font-bold text-green-600 focus:outline-none focus:border-green-500"
              >
                <option value="iFood">iFood (18%)</option>
                <option value="Pede10">Pede10 (14%)</option>
                <option value="AnotaAi">Anota Aí (12%)</option>
              </select>
            </div>
          </div>

          {/* Resumo Financeiro Atual */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 rounded-xl border-2 border-slate-200">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-600 mb-1">Receita Bruta</p>
                <p className="text-xl font-bold text-slate-900">
                  R$ {receitaBrutaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-500">
                  {cenarioAtual.pedidosMes} × R$ {ticketComFrete.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1">Taxa {cenarioAtual.plataformaUsada}</p>
                <p className="text-xl font-bold text-red-600">
                  - R$ {custoPlataformaAtual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-500">
                  {(cenarioAtual.taxaPlataforma * 100).toFixed(0)}% da receita
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1">Receita Líquida</p>
                <p className="text-xl font-bold text-green-600">
                  R$ {receitaLiquidaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-500">Após taxas</p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1">Lucro Operacional</p>
                <p className={`text-xl font-bold ${lucroOperacional >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  R$ {lucroOperacional.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-500">Após gastos fixos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparação com TRUST AI */}
        <div className="bg-white p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            <h3 className="text-2xl font-bold text-slate-900">Impacto da Migração para TRUST AI</h3>
          </div>

          <div className="overflow-hidden rounded-xl border-2 border-slate-200">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                  <th className="px-4 py-3 text-left text-sm font-bold">Plano</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Custo Plataforma</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Receita Líquida</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Lucro Operacional</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Economia vs Atual</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Ganho de Lucro</th>
                </tr>
              </thead>
              <tbody>
                {/* Situação Atual */}
                <tr className="border-b border-slate-200 bg-red-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <span className="text-sm font-bold text-red-900">
                        {cenarioAtual.plataformaUsada} (Atual)
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{(cenarioAtual.taxaPlataforma * 100).toFixed(0)}% da receita</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-red-600">
                      R$ {custoPlataformaAtual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-slate-900">
                      R$ {receitaLiquidaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className={`text-base font-bold ${lucroOperacional >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      R$ {lucroOperacional.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className="text-xs text-slate-500">Base de comparação</span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className="text-xs text-slate-500">-</span>
                  </td>
                </tr>

                {/* TRUST AI Basic */}
                <tr className="border-b border-slate-200 hover:bg-blue-50">
                  <td className="px-4 py-4">
                    <span className="text-sm font-bold text-blue-900">TRUST AI Basic</span>
                    <p className="text-xs text-slate-600">R$ 400 + R$ 1,00/pedido</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {custoTrustAIBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">
                      R$ 400 + R$ {(cenarioAtual.pedidosMes * 1.00).toLocaleString('pt-BR')}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {receitaLiquidaComBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {lucroComBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {economiaBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">economia/mês</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      +R$ {(lucroComBasic - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComBasic - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}%
                    </p>
                  </td>
                </tr>

                {/* TRUST AI Plus */}
                <tr className="border-b border-slate-200 hover:bg-green-50">
                  <td className="px-4 py-4">
                    <span className="text-sm font-bold text-green-900">TRUST AI Plus</span>
                    <p className="text-xs text-slate-600">R$ 600 + R$ 1,00/pedido</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {custoTrustAIPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">
                      R$ 600 + R$ {(cenarioAtual.pedidosMes * 1.00).toLocaleString('pt-BR')}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {receitaLiquidaComPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {lucroComPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {economiaPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">economia/mês</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      +R$ {(lucroComPlus - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComPlus - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}%
                    </p>
                  </td>
                </tr>

                {/* TRUST AI Master */}
                <tr className="border-b-2 border-slate-300 hover:bg-orange-50">
                  <td className="px-4 py-4">
                    <span className="text-sm font-bold text-orange-900">TRUST AI Master</span>
                    <p className="text-xs text-slate-600">R$ 1.000 + R$ 1,00/pedido</p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {custoTrustAIMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-500">
                      R$ 1.000 + R$ {(cenarioAtual.pedidosMes * 1.00).toLocaleString('pt-BR')}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {receitaLiquidaComMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      R$ {lucroComMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      R$ {economiaMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">economia/mês</p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-base font-bold text-green-700">
                      +R$ {(lucroComMaster - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComMaster - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}%
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Insights Finais */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">Impacto Financeiro Anual com TRUST AI Basic</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm text-green-100 mb-1">Economia Mensal</p>
              <p className="text-3xl font-bold">
                R$ {economiaBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <p className="text-sm text-green-100 mb-1">Economia Anual</p>
              <p className="text-3xl font-bold">
                R$ {(economiaBasic * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border-2 border-white/30">
              <p className="text-sm text-green-100 mb-1">Aumento no Lucro</p>
              <p className="text-3xl font-bold">
                +{(((lucroComBasic - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {/* Análise Consolidada com Custos Fixos */}
        <div className="bg-white p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-purple-600" />
            <h3 className="text-2xl font-bold text-slate-900">Análise Consolidada com Custos Fixos Projetados</h3>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Projeção completa: Receita Bruta → Taxa de Plataforma → Custos Fixos = Lucro Líquido Final
          </p>

          <div className="overflow-hidden rounded-xl border-2 border-slate-200">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-purple-700 to-purple-800 text-white">
                  <th className="px-4 py-3 text-left text-sm font-bold">Plano</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Receita Bruta</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Taxa Plataforma</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Receita Líquida</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Custos Fixos</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Lucro Líquido</th>
                  <th className="px-4 py-3 text-right text-sm font-bold">Margem</th>
                </tr>
              </thead>
              <tbody>
                {/* Situação Atual */}
                <tr className="border-b-2 border-red-300 bg-red-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <div>
                        <p className="text-sm font-bold text-red-900">{cenarioAtual.plataformaUsada} (Atual)</p>
                        <p className="text-xs text-slate-600">{(cenarioAtual.taxaPlataforma * 100).toFixed(0)}% sobre receita</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-slate-900">
                      R$ {receitaBrutaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-red-600">
                      -R$ {custoPlataformaAtual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-blue-600">
                      R$ {receitaLiquidaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-orange-600">
                      -R$ {totalGastosFixos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-red-100">
                    <p className={`text-lg font-bold ${lucroOperacional >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      R$ {lucroOperacional.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-sm font-bold text-slate-700">
                      {((lucroOperacional / receitaBrutaMensal) * 100).toFixed(1)}%
                    </p>
                  </td>
                </tr>

                {/* TRUST AI Basic */}
                <tr className="border-b border-slate-200 hover:bg-blue-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-blue-900">TRUST AI Basic</p>
                      <p className="text-xs text-slate-600">R$ 400 + R$ 1,00/pedido</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-slate-900">
                      R$ {receitaBrutaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      -R$ {custoTrustAIBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-blue-600">
                      R$ {receitaLiquidaComBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-orange-600">
                      -R$ {totalGastosFixos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-lg font-bold text-green-600">
                      R$ {lucroComBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-700 font-bold">
                      +R$ {(lucroComBasic - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-sm font-bold text-green-700">
                      {((lucroComBasic / receitaBrutaMensal) * 100).toFixed(1)}%
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComBasic / receitaBrutaMensal) - (lucroOperacional / receitaBrutaMensal)) * 100).toFixed(1)}pp
                    </p>
                  </td>
                </tr>

                {/* TRUST AI Plus */}
                <tr className="border-b border-slate-200 hover:bg-green-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-green-900">TRUST AI Plus</p>
                      <p className="text-xs text-slate-600">R$ 600 + R$ 1,00/pedido</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-slate-900">
                      R$ {receitaBrutaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      -R$ {custoTrustAIPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-blue-600">
                      R$ {receitaLiquidaComPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-orange-600">
                      -R$ {totalGastosFixos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-lg font-bold text-green-600">
                      R$ {lucroComPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-700 font-bold">
                      +R$ {(lucroComPlus - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-sm font-bold text-green-700">
                      {((lucroComPlus / receitaBrutaMensal) * 100).toFixed(1)}%
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComPlus / receitaBrutaMensal) - (lucroOperacional / receitaBrutaMensal)) * 100).toFixed(1)}pp
                    </p>
                  </td>
                </tr>

                {/* TRUST AI Master */}
                <tr className="border-b-2 border-slate-300 hover:bg-orange-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-orange-900">TRUST AI Master</p>
                      <p className="text-xs text-slate-600">R$ 1.000 + R$ 1,00/pedido</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-slate-900">
                      R$ {receitaBrutaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-green-600">
                      -R$ {custoTrustAIMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-blue-600">
                      R$ {receitaLiquidaComMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-base font-bold text-orange-600">
                      -R$ {totalGastosFixos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right bg-green-50">
                    <p className="text-lg font-bold text-green-600">
                      R$ {lucroComMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-green-700 font-bold">
                      +R$ {(lucroComMaster - lucroOperacional).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <p className="text-sm font-bold text-green-700">
                      {((lucroComMaster / receitaBrutaMensal) * 100).toFixed(1)}%
                    </p>
                    <p className="text-xs text-green-600">
                      +{(((lucroComMaster / receitaBrutaMensal) - (lucroOperacional / receitaBrutaMensal)) * 100).toFixed(1)}pp
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Resumo Visual */}
          <div className="mt-6 grid md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 p-4 rounded-xl">
              <p className="text-xs text-red-700 font-bold mb-1">SITUAÇÃO ATUAL</p>
              <p className="text-2xl font-bold text-red-600">
                R$ {lucroOperacional.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-slate-600 mt-1">Lucro líquido mensal</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 p-4 rounded-xl">
              <p className="text-xs text-blue-700 font-bold mb-1">COM BASIC</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {lucroComBasic.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-600 mt-1 font-bold">
                +{(((lucroComBasic - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}% de lucro
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 p-4 rounded-xl">
              <p className="text-xs text-green-700 font-bold mb-1">COM PLUS</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {lucroComPlus.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-600 mt-1 font-bold">
                +{(((lucroComPlus - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}% de lucro
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300 p-4 rounded-xl">
              <p className="text-xs text-orange-700 font-bold mb-1">COM MASTER</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {lucroComMaster.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-green-600 mt-1 font-bold">
                +{(((lucroComMaster - lucroOperacional) / lucroOperacional) * 100).toFixed(1)}% de lucro
              </p>
            </div>
          </div>

          {/* Projeção Anual */}
          <div className="mt-6 bg-gradient-to-r from-purple-600 to-purple-700 p-6 rounded-xl text-white">
            <h4 className="text-xl font-bold mb-4">Projeção Anual (12 meses)</h4>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                <p className="text-xs text-purple-100 mb-1">Lucro Anual Atual</p>
                <p className="text-xl font-bold">
                  R$ {(lucroOperacional * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg border-2 border-white/30">
                <p className="text-xs text-purple-100 mb-1">Lucro Anual com Basic</p>
                <p className="text-xl font-bold">
                  R$ {(lucroComBasic * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-green-200 font-bold mt-1">
                  +R$ {((lucroComBasic - lucroOperacional) * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg border-2 border-white/30">
                <p className="text-xs text-purple-100 mb-1">Lucro Anual com Plus</p>
                <p className="text-xl font-bold">
                  R$ {(lucroComPlus * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-green-200 font-bold mt-1">
                  +R$ {((lucroComPlus - lucroOperacional) * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg border-2 border-white/30">
                <p className="text-xs text-purple-100 mb-1">Lucro Anual com Master</p>
                <p className="text-xl font-bold">
                  R$ {(lucroComMaster * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-green-200 font-bold mt-1">
                  +R$ {((lucroComMaster - lucroOperacional) * 12).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}