import { 
  Smartphone, CreditCard, Monitor, Scale, Package, 
  Bell, Bot, ShoppingCart, TrendingUp, FileText, 
  Zap, Database, Link2, CheckCircle2, Wifi
} from 'lucide-react';

export function IntegrationSlide() {
  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6 md:p-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Link2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl text-slate-900">Eats Food - Tecnologia Integrada</h2>
            <p className="text-base md:text-lg text-slate-600">Ecossistema completo de APIs e integrações em tempo real</p>
          </div>
        </div>
        <div className="h-1 w-40 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Cardápio Digital Integrado */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-blue-200 p-6 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-slate-900 mb-2">Cardápio Digital Inteligente</h3>
              <p className="text-sm text-slate-600 mb-4">
                Plataforma web 100% responsiva com sincronização em tempo real. Cliente acessa via QR Code, faz pedidos diretamente e acompanha status.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Atualização automática de disponibilidade</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Interface mobile-first otimizada</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Login rápido via Google OAuth</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* API de Pagamento */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-green-200 p-6 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <CreditCard className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-slate-900 mb-2">API de Pagamento Integrada</h3>
              <p className="text-sm text-slate-600 mb-4">
                Conexão direta com maquininhas de cartão via API. Processamento seguro e rápido de transações com reconciliação automática.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Integração com principais adquirentes</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Split de pagamento automático</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Relatório financeiro em tempo real</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Totem de Autoatendimento */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-purple-200 p-6 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <Monitor className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-slate-900 mb-2">Totem de Autoatendimento</h3>
              <p className="text-sm text-slate-600 mb-4">
                Interface touchscreen otimizada para pedidos rápidos. Reduz filas, acelera atendimento e melhora a experiência do cliente.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Interface intuitiva e acessível</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Pagamento integrado no totem</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Emissão de senha digital</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Balança Integrada */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-6 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <Scale className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-slate-900 mb-2">Balança Integrada via API</h3>
              <p className="text-sm text-slate-600 mb-4">
                Conexão direta com balanças para bufês e self-service. Precificação automática por peso com controle rigoroso de custos.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Cálculo instantâneo de preços</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Registro automático de consumo</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>Análise de margens por prato</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controle de Estoque em Tempo Real */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl shadow-xl p-6 mb-6 text-white">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Package className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-medium mb-2">Controle de Estoque em Tempo Real</h3>
            <p className="text-slate-300">
              Sistema inteligente que monitora, alerta e prevê necessidades de reposição automaticamente.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Alertas Automáticos */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-5 h-5 text-yellow-400" />
              <h4 className="font-medium">Alertas Automáticos</h4>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                <span>Estoque mínimo atingido</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                <span>Produtos próximos ao vencimento</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                <span>Consumo acima da média</span>
              </li>
            </ul>
          </div>

          {/* Sincronização */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-3">
              <Wifi className="w-5 h-5 text-green-400" />
              <h4 className="font-medium">Sync Multi-Local</h4>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                <span>Atualização instantânea</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                <span>Transferência entre unidades</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                <span>Controle centralizado</span>
              </li>
            </ul>
          </div>

          {/* Inteligência de Dados */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <h4 className="font-medium">Previsão Inteligente</h4>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span>Análise de padrões de consumo</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span>Sugestão de compras otimizada</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <span>Redução de desperdício</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Assistente IA Humanizado */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-xl p-6 text-white">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-medium mb-2">Assistente IA Humanizado</h3>
            <p className="text-purple-100">
              Inteligência artificial que entende seu negócio e executa tarefas complexas em segundos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Lista de Compras Automática */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-3">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-2">Lista de Compras</h4>
            <p className="text-sm text-purple-100">
              IA analisa estoque, vendas e sazonalidade para gerar lista de compras otimizada automaticamente.
            </p>
          </div>

          {/* Relatório de Caixa */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-3">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-2">Relatório de Caixa</h4>
            <p className="text-sm text-purple-100">
              Pergunte ao assistente e receba relatórios detalhados de faturamento, custos e margens em tempo real.
            </p>
          </div>

          {/* Análise de Fluxo */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center mb-3">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-2">Fluxo de Caixa</h4>
            <p className="text-sm text-purple-100">
              Projeções inteligentes de receitas e despesas com base no histórico e tendências do mercado.
            </p>
          </div>

          {/* Avaliação de Custos */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg flex items-center justify-center mb-3">
              <Database className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-medium mb-2">Avaliação de Custos</h4>
            <p className="text-sm text-purple-100">
              Análise profunda de custos por prato, desperdícios, margens e sugestões de precificação estratégica.
            </p>
          </div>
        </div>

        {/* Chat Preview */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Assistente Online</span>
          </div>
          <div className="space-y-2">
            <div className="bg-white text-slate-900 p-3 rounded-lg rounded-bl-sm text-sm">
              <strong>Você:</strong> Preciso do relatório de ontem
            </div>
            <div className="bg-purple-500/50 p-3 rounded-lg rounded-br-sm text-sm">
              <strong>IA:</strong> Claro! Ontem seu restaurante faturou R$ 3.847,00 com 142 pedidos. Ticket médio de R$ 27,09. Margem líquida de 34,2%. Quer mais detalhes? 📊
            </div>
          </div>
        </div>
      </div>

      {/* Footer Badge */}
      <div className="mt-6 flex items-center justify-center">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full">
          <Zap className="w-5 h-5" />
          <span className="font-medium">Tudo integrado. Tudo em tempo real. Tudo simples.</span>
        </div>
      </div>
    </div>
  );
}
