import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RefreshCcw, TrendingUp, AlertTriangle, CheckCircle2, TrendingDown, Cloud, CloudRain, Sun, Calendar } from 'lucide-react';
import { useTickets } from '../contexts/TicketContext';

export function AnaliseSimulacao() {
  const { tickets } = useTickets();
  const [simulacaoData, setSimulacaoData] = useState<any[]>([]);
  const [resumo, setResumo] = useState<any>(null);

  const gerarSimulacao = () => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    
    // Helpers
    const randomRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
    
    // Base values from Context
    const { minimo, medio, alto, frete } = tickets;

    // CLIMA E SAZONALIDADE - Fatores que afetam o volume de pedidos
    const climaFatores = {
      // Fator climático por mês (baseado em clima típico brasileiro)
      0: { clima: 'Verão/Chuvas', fator: 0.85, icon: 'rain' }, // Jan - chuvas de verão
      1: { clima: 'Carnaval', fator: 1.35, icon: 'sun' },       // Fev - pico carnaval
      2: { clima: 'Chuvas', fator: 0.90, icon: 'rain' },        // Mar - fim do verão
      3: { clima: 'Outono/Páscoa', fator: 1.15, icon: 'sun' },  // Abr - Páscoa
      4: { clima: 'Dia das Mães', fator: 1.40, icon: 'sun' },   // Mai - pico Dia das Mães
      5: { clima: 'Festas Juninas', fator: 1.20, icon: 'cloud' },// Jun - festas juninas
      6: { clima: 'Inverno', fator: 0.75, icon: 'cloud' },      // Jul - inverno/frio
      7: { clima: 'Dia dos Pais', fator: 1.25, icon: 'cloud' }, // Ago - Dia dos Pais
      8: { clima: 'Inverno', fator: 0.80, icon: 'cloud' },      // Set - ainda frio
      9: { clima: 'Crianças', fator: 1.10, icon: 'sun' },       // Out - Dia das Crianças
      10: { clima: 'Black Friday', fator: 1.05, icon: 'sun' },  // Nov - Black Friday
      11: { clima: 'Natal/Festas', fator: 1.50, icon: 'sun' }   // Dez - pico fim de ano
    };

    // Scenarios Configuration
    // Pessimistic: Lower volume, tendency towards minimum ticket
    // Median: Base volume (1000), tendency towards medium ticket
    // Optimistic: Higher volume, tendency towards high ticket
    const scenarios = {
      pessimo: { 
        label: 'Péssimo',
        color: '#ef4444', // red-500
        ordersBase: 700, 
        weightMin: 0.6, weightMed: 0.3, weightHigh: 0.1 
      },
      mediano: { 
        label: 'Mediano',
        color: '#64748b', // slate-500 (or blue/grey)
        ordersBase: 1000, 
        weightMin: 0.2, weightMed: 0.6, weightHigh: 0.2 
      },
      bom: { 
        label: 'Bom',
        color: '#22c55e', // green-500
        ordersBase: 1300, 
        weightMin: 0.1, weightMed: 0.3, weightHigh: 0.6 
      }
    };

    let accPessimo = 0;
    let accMediano = 0;
    let accBom = 0;

    const newData = meses.map((mes, index) => {
      const climaInfo = climaFatores[index as keyof typeof climaFatores];
      
      const calcScenario = (type: 'pessimo' | 'mediano' | 'bom') => {
        const { ordersBase, weightMin, weightMed, weightHigh } = scenarios[type];
        
        // Aplica fator climático/sazonal + variação aleatória menor
        const ordersWithClimate = ordersBase * climaInfo.fator;
        // Random fluctuation +/- 8% (mais sutil que antes)
        const orders = randomRange(
          Math.floor(ordersWithClimate * 0.92), 
          Math.floor(ordersWithClimate * 1.08)
        );
        
        // Weighted Average Ticket for this month's mix
        // Em meses de alta demanda, o ticket médio tende a subir um pouco
        const ticketBoost = climaInfo.fator > 1.0 ? 1.05 : 1.0;
        
        const wMin = weightMin + (Math.random() * 0.08 - 0.04);
        const wHigh = weightHigh + (Math.random() * 0.08 - 0.04);
        const wMed = 1 - wMin - wHigh;

        const avgTicketVal = ((minimo * wMin) + (medio * wMed) + (alto * wHigh)) * ticketBoost;
        const ticketFinal = avgTicketVal + frete;
        
        const revenue = orders * ticketFinal;
        
        // Costs Calculation
        // Trust AI Basic (assuming Basic for comparison as baseline): R$ 400 + R$ 1.00/order
        const costTrust = 400 + (orders * 1.00); 
        
        // Competitor (iFood 18%)
        const costCompetitor = revenue * 0.18;
        
        const saving = costCompetitor - costTrust;
        
        return { orders, revenue, saving, costTrust, costCompetitor };
      };

      const pessimo = calcScenario('pessimo');
      const mediano = calcScenario('mediano');
      const bom = calcScenario('bom');

      accPessimo += pessimo.saving;
      accMediano += mediano.saving;
      accBom += bom.saving;

      return {
        mes,
        pessimo: pessimo.saving,
        mediano: mediano.saving,
        bom: bom.saving,
        accPessimo,
        accMediano,
        accBom,
        climaInfo,
        details: { pessimo, mediano, bom }
      };
    });

    setSimulacaoData(newData);
    setResumo({
      pessimo: accPessimo,
      mediano: accMediano,
      bom: accBom
    });
  };

  useEffect(() => {
    gerarSimulacao();
  }, [tickets]); // Regenerate when tickets change

  if (!resumo) return null;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const dataPoint = simulacaoData.find(d => d.mes === label);
      const climaIcon = dataPoint?.climaInfo?.icon === 'rain' ? <CloudRain className="w-4 h-4" /> : 
                       dataPoint?.climaInfo?.icon === 'cloud' ? <Cloud className="w-4 h-4" /> : 
                       <Sun className="w-4 h-4" />;
      
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <p className="font-bold text-slate-900">{label}</p>
            {climaIcon}
          </div>
          {dataPoint && (
            <div className="flex items-center gap-1 mb-2 text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded">
              <Calendar className="w-3 h-3" />
              <span>{dataPoint.climaInfo.clima}</span>
            </div>
          )}
          {payload.map((p: any, index: number) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-sm text-slate-600 capitalize">
                {p.name === 'accPessimo' ? 'Conservador' : p.name === 'accMediano' ? 'Realista' : 'Otimista'}:
              </span>
              <span className="text-sm font-bold text-slate-900">
                R$ {p.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-2xl mt-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-orange-600" />
            Simulação de Cenários (12 Meses)
          </h3>
          <p className="text-slate-600 mt-1">
            Projeção de <strong>Economia Acumulada</strong> variando volume de pedidos e mix de tickets.
          </p>
        </div>
        <button 
          onClick={gerarSimulacao}
          className="flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors font-medium"
        >
          <RefreshCcw className="w-4 h-4" />
          Nova Simulação
        </button>
      </div>

      {/* Legenda de Fatores */}
      <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
          <Cloud className="w-4 h-4" />
          Fatores Considerados na Simulação
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2 text-blue-700">
            <CloudRain className="w-4 h-4" />
            <span>Clima e Chuvas</span>
          </div>
          <div className="flex items-center gap-2 text-blue-700">
            <Calendar className="w-4 h-4" />
            <span>Datas Comemorativas</span>
          </div>
          <div className="flex items-center gap-2 text-blue-700">
            <TrendingUp className="w-4 h-4" />
            <span>Sazonalidade</span>
          </div>
          <div className="flex items-center gap-2 text-blue-700">
            <Sun className="w-4 h-4" />
            <span>Variações Diárias</span>
          </div>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Pessimo */}
        <div className="bg-red-50 border-2 border-red-100 rounded-xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <TrendingDown className="w-16 h-16 text-red-600" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-red-200 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-red-700" />
            </div>
            <span className="font-bold text-red-800">Cenário Conservador</span>
          </div>
          <p className="text-sm text-red-600 mb-1">Economia Projetada</p>
          <p className="text-2xl font-bold text-red-700">
            R$ {resumo.pessimo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-red-500 mt-2 font-medium">
            Média: ~700 pedidos/mês (Ticket Baixo)
          </p>
        </div>

        {/* Mediano */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <TrendingUp className="w-16 h-16 text-slate-600" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-slate-200 rounded-lg">
              <TrendingUp className="w-4 h-4 text-slate-700" />
            </div>
            <span className="font-bold text-slate-800">Cenário Realista</span>
          </div>
          <p className="text-sm text-slate-600 mb-1">Economia Projetada</p>
          <p className="text-2xl font-bold text-slate-800">
            R$ {resumo.mediano.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            Média: ~1.000 pedidos/mês (Ticket Misto)
          </p>
        </div>

        {/* Bom */}
        <div className="bg-green-50 border-2 border-green-100 rounded-xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <CheckCircle2 className="w-16 h-16 text-green-600" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-green-200 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-green-700" />
            </div>
            <span className="font-bold text-green-800">Cenário Otimista</span>
          </div>
          <p className="text-sm text-green-600 mb-1">Economia Projetada</p>
          <p className="text-2xl font-bold text-green-700">
            R$ {resumo.bom.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-xs text-green-500 mt-2 font-medium">
            Média: ~1.300 pedidos/mês (Ticket Alto)
          </p>
        </div>
      </div>

      {/* Gráfico */}
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={simulacaoData}
            margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="mes" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            
            <Line 
              type="monotone" 
              dataKey="accPessimo" 
              name="Cenário Conservador" 
              stroke="#ef4444" 
              strokeWidth={3}
              dot={{ r: 4, fill: '#ef4444', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="accMediano" 
              name="Cenário Realista" 
              stroke="#64748b" 
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ r: 4, fill: '#64748b', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="accBom" 
              name="Cenário Otimista" 
              stroke="#22c55e" 
              strokeWidth={3}
              dot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-100">
        <h4 className="font-bold text-orange-800 mb-2">O que isso significa?</h4>
        <p className="text-sm text-orange-700">
          Mesmo no <strong>Cenário Conservador</strong> (Péssimo), a economia gerada pela TRUST AI em relação aos concorrentes é significativa ao longo do ano.
          No <strong>Cenário Otimista</strong>, a economia pode superar R$ {resumo.bom.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} anuais, 
          recursos que sobram no seu caixa para reinvestir no restaurante.
        </p>
      </div>
    </div>
  );
}