import { Calculator, DollarSign, TrendingUp, Save } from 'lucide-react';
import { useState } from 'react';
import { useTickets } from '../contexts/TicketContext';

export function ScenarioSlide() {
  const { salvarTickets: salvarTicketsContext } = useTickets();
  
  // Simulação de Tickets
  const [ticketMinimo, setTicketMinimo] = useState(25);
  const [ticketMedio, setTicketMedio] = useState(50);
  const [ticketAlto, setTicketAlto] = useState(100);
  const [frete, setFrete] = useState(5);
  
  // Tickets Salvos
  const [ticketsSalvos, setTicketsSalvos] = useState({ minimo: 25, medio: 50, alto: 100, frete: 5 });
  const [mensagemSalvo, setMensagemSalvo] = useState(false);

  // Gastos Fixos Mensais (simplificado)
  const [funcionarios, setFuncionarios] = useState(7000);
  const [outrosFixos, setOutrosFixos] = useState(3000);

  // Função para salvar tickets
  const salvarTickets = () => {
    const novosTickets = { minimo: ticketMinimo, medio: ticketMedio, alto: ticketAlto, frete: frete };
    setTicketsSalvos(novosTickets);
    salvarTicketsContext(novosTickets); // Salvar no Context
    setMensagemSalvo(true);
    setTimeout(() => setMensagemSalvo(false), 2000);
  };

  // Cálculos - usando tickets salvos
  const gastosFixosTotal = funcionarios + outrosFixos;
  const ticketMedioSalvo = (ticketsSalvos.minimo + ticketsSalvos.medio + ticketsSalvos.alto) / 3 + ticketsSalvos.frete;
  
  // Estimativa com 1000 pedidos usando tickets salvos (cada ticket + frete)
  const pedidosEstimados = 1000;
  const receitaMensal = ticketMedioSalvo * pedidosEstimados;

  return (
    <div className="h-full bg-gradient-to-br from-green-600 to-green-800 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto md:overflow-hidden">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <Calculator className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-white">Simulação de Cenário</h2>
        </div>
        <p className="text-base sm:text-lg md:text-xl text-green-100">Planeje e simule seus gastos e receitas</p>
        <div className="h-1 w-24 sm:w-32 bg-white rounded-full mt-2 sm:mt-3"></div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column - Simulador de Tickets */}
        <div className="flex flex-col gap-4">
          {/* Ticket Values */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl flex-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
              <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              <h3 className="text-xl sm:text-2xl text-slate-900">Simulação de Tickets</h3>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {/* Ticket Mínimo */}
              <div>
                <label className="flex items-center justify-between mb-2">
                  <span className="text-slate-900 font-medium">Ticket Mínimo</span>
                  <span className="text-green-600 font-bold text-lg">R$ {ticketMinimo.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={ticketMinimo}
                  onChange={(e) => setTicketMinimo(Number(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>R$ 0</span>
                  <span>R$ 150</span>
                </div>
              </div>

              {/* Ticket Médio */}
              <div>
                <label className="flex items-center justify-between mb-2">
                  <span className="text-slate-900 font-medium">Ticket Médio</span>
                  <span className="text-green-600 font-bold text-lg">R$ {ticketMedio.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={ticketMedio}
                  onChange={(e) => setTicketMedio(Number(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>R$ 0</span>
                  <span>R$ 150</span>
                </div>
              </div>

              {/* Ticket Alto */}
              <div>
                <label className="flex items-center justify-between mb-2">
                  <span className="text-slate-900 font-medium">Ticket Alto</span>
                  <span className="text-green-600 font-bold text-lg">R$ {ticketAlto.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={ticketAlto}
                  onChange={(e) => setTicketAlto(Number(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>R$ 0</span>
                  <span>R$ 150</span>
                </div>
              </div>

              {/* Frete */}
              <div>
                <label className="flex items-center justify-between mb-2">
                  <span className="text-slate-900 font-medium">Frete</span>
                  <span className="text-green-600 font-bold text-lg">R$ {frete.toFixed(2)}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="5"
                  value={frete}
                  onChange={(e) => setFrete(Number(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>R$ 0</span>
                  <span>R$ 20</span>
                </div>
              </div>

              {/* Botão Salvar */}
              <button
                onClick={salvarTickets}
                className="w-full mt-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
              >
                <Save className="w-5 h-5" />
                <span className="font-medium">Salvar Valores</span>
              </button>

              {/* Mensagem de Sucesso */}
              {mensagemSalvo && (
                <div className="bg-green-100 border-2 border-green-500 text-green-800 px-4 py-2 rounded-lg text-center text-sm font-medium animate-pulse">
                  ✓ Valores salvos com sucesso!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Gastos Físicos */}
        <div className="bg-white p-6 rounded-2xl flex flex-col">
          <div className="flex items-center gap-3 mb-5">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl text-slate-900">Gastos Físicos e Projeções</h3>
          </div>

          <div className="flex-1 space-y-4">
            {/* Gastos Fixos */}
            <div className="p-5 bg-blue-50 border-2 border-blue-200 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg text-slate-900 font-medium">Gastos Fixos Mensais</h4>
                <span className="text-2xl font-bold text-blue-600">R$ {gastosFixosTotal.toLocaleString('pt-BR')}</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-600">Funcionários</span>
                  <div className="relative w-32">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-slate-500">R$</span>
                    <input
                      type="number"
                      value={funcionarios}
                      onChange={(e) => setFuncionarios(Number(e.target.value))}
                      className="w-full pl-7 pr-2 py-1 text-sm border border-blue-300 rounded focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-600">Outros</span>
                  <div className="relative w-32">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-slate-500">R$</span>
                    <input
                      type="number"
                      value={outrosFixos}
                      onChange={(e) => setOutrosFixos(Number(e.target.value))}
                      className="w-full pl-7 pr-2 py-1 text-sm border border-blue-300 rounded focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Receita Estimada */}
            <div className="p-5 bg-green-50 border-2 border-green-200 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg text-slate-900 font-medium">Receita Mensal Estimada</h4>
                <span className="text-2xl font-bold text-green-600">R$ {receitaMensal.toLocaleString('pt-BR')}</span>
              </div>
              <div className="mb-3">
                <p className="text-sm text-slate-600 mb-2">
                  Estimativa baseada em <span className="font-bold text-green-600">1.000 pedidos/mês</span> usando tickets salvos
                </p>
                <p className="text-xs text-slate-600">
                  Ticket médio salvo: R$ {ticketMedioSalvo.toFixed(2)}
                </p>
              </div>

              {/* Tabela de Breakdown por Ticket */}
              <div className="p-3 bg-white border border-green-300 rounded-lg">
                <h5 className="text-sm font-bold text-slate-700 mb-2">Breakdown por Tipo de Ticket</h5>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Ticket Mínimo (R$ {ticketsSalvos.minimo} + R$ {ticketsSalvos.frete})</span>
                    <span className="font-medium text-slate-900">R$ {((ticketsSalvos.minimo + ticketsSalvos.frete) * pedidosEstimados).toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Ticket Médio (R$ {ticketsSalvos.medio} + R$ {ticketsSalvos.frete})</span>
                    <span className="font-medium text-slate-900">R$ {((ticketsSalvos.medio + ticketsSalvos.frete) * pedidosEstimados).toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Ticket Alto (R$ {ticketsSalvos.alto} + R$ {ticketsSalvos.frete})</span>
                    <span className="font-medium text-slate-900">R$ {((ticketsSalvos.alto + ticketsSalvos.frete) * pedidosEstimados).toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-green-300 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-800">Média ({pedidosEstimados.toLocaleString('pt-BR')} pedidos)</span>
                    <span className="text-base font-bold text-green-600">R$ {receitaMensal.toLocaleString('pt-BR')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}