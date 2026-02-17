import { 
  Utensils, Truck, DollarSign, Package, ShoppingCart, ChefHat, Bell, 
  Bot, MessageSquare, Menu, LogIn, Smartphone, Monitor, Zap, BarChart3, Ticket
} from 'lucide-react';

export function ProductSlide() {
  return (
    <div className="h-full bg-gradient-to-br from-slate-50 to-white p-4 sm:p-6 md:p-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center">
            <Utensils className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-slate-900">Trust Eats - Visão Completa do Produto</h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-600">Ecossistema completo de gestão inteligente para restaurantes</p>
          </div>
        </div>
        <div className="h-1 w-32 sm:w-40 bg-gradient-to-r from-orange-500 to-blue-600 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Column 1 - Gestão Operacional */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-4 rounded-xl text-white">
            <h3 className="text-xl mb-3 flex items-center gap-2">
              <Monitor className="w-5 h-5" />
              Gestão Operacional
            </h3>
          </div>

          {/* Gestão de Mesas */}
          <div className="bg-white border-2 border-blue-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Utensils className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Gestão de Mesas</h4>
            </div>
            <p className="text-sm text-slate-600 mb-2">
              Controle completo de ocupação e status em tempo real
            </p>
            <div className="flex gap-1">
              <div className="flex-1 h-2 bg-blue-200 rounded"></div>
              <div className="flex-1 h-2 bg-green-200 rounded"></div>
              <div className="flex-1 h-2 bg-orange-200 rounded"></div>
            </div>
          </div>

          {/* Token Autoatendimento */}
          <div className="bg-white border-2 border-purple-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                <Ticket className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Token Autoatendimento</h4>
            </div>
            <p className="text-sm text-slate-600 mb-2">
              Sistema de senhas digitais para gestão de filas e atendimento
            </p>
            <div className="flex items-center gap-2 bg-purple-50 p-2 rounded-lg">
              <span className="text-2xl font-bold text-purple-600">A-045</span>
              <div className="flex-1 h-1 bg-purple-200 rounded animate-pulse"></div>
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white border-2 border-green-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <Truck className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Delivery Integrado</h4>
            </div>
            <p className="text-sm text-slate-600">
              Gestão unificada de entregas e integração com plataformas
            </p>
          </div>

          {/* Financeiro */}
          <div className="bg-white border-2 border-orange-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Financeiro</h4>
            </div>
            <p className="text-sm text-slate-600 mb-2">
              Controle de vendas, custos e lucratividade
            </p>
            <div className="flex items-center gap-2 text-xs">
              <BarChart3 className="w-3 h-3 text-green-600" />
              <span className="text-green-600 font-medium">+24% este mês</span>
            </div>
          </div>

          {/* Estoque */}
          <div className="bg-white border-2 border-blue-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Estoque Inteligente</h4>
            </div>
            <p className="text-sm text-slate-600 mb-2">
              Monitoramento automático e previsão de reposição
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-red-600">2 itens com estoque baixo</span>
            </div>
          </div>
        </div>

        {/* Column 2 - IA & Atendimento */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-4 rounded-xl text-white">
            <h3 className="text-xl mb-3 flex items-center gap-2">
              <Bot className="w-5 h-5" />
              IA & Atendimento
            </h3>
          </div>

          {/* IA + Chatbot */}
          <div className="bg-white border-2 border-purple-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Chatbot IA</h4>
            </div>
            <p className="text-sm text-slate-600 mb-3">
              Atendimento 24/7 humanizado e inteligente
            </p>
            {/* Mini chat preview */}
            <div className="bg-slate-50 p-3 rounded-lg space-y-2">
              <div className="bg-purple-500 text-white px-3 py-1.5 rounded-lg rounded-tl-sm text-xs">
                Olá! Como posso ajudar?
              </div>
              <div className="bg-white px-3 py-1.5 rounded-lg rounded-tr-sm text-xs border ml-4">
                Quero fazer um pedido
              </div>
            </div>
          </div>

          {/* Canais de Atendimento */}
          <div className="bg-white border-2 border-slate-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-5 h-5 text-slate-700" />
              <h4 className="text-lg text-slate-900 font-medium">Multi-Canal</h4>
            </div>
            <div className="flex gap-2 justify-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
            </div>
            <p className="text-xs text-slate-600 text-center mt-2">WhatsApp · Instagram · Facebook</p>
          </div>

          {/* Alertas em Tempo Real */}
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-4 rounded-xl text-white">
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-5 h-5" />
              <h4 className="text-lg font-medium">Alertas em Tempo Real</h4>
            </div>
            <div className="space-y-2">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Pedido atrasado</p>
                  <p className="text-xs opacity-80">Mesa 8 - 18min de atraso</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                <div className="flex-1">
                  <p className="text-sm">Pedido novo</p>
                  <p className="text-xs opacity-80">Mesa 15 - Pizza Margherita</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Chamar garçom</p>
                  <p className="text-xs opacity-80">Mesa 3 - Autoatendimento</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm">Fechar comanda</p>
                  <p className="text-xs opacity-80">Mesa 12 - Solicita conta</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operações Quick Access */}
          <div className="bg-white border-2 border-slate-200 p-4 rounded-xl">
            <h4 className="text-sm text-slate-600 mb-3">Acesso Rápido</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-slate-600">Pedidos</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-slate-600">Estoque</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <ChefHat className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-slate-600">Cozinha</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 - Eats Food (Cardápio Digital) */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-green-500 to-green-700 p-4 rounded-xl text-white">
            <h3 className="text-xl mb-3 flex items-center gap-2">
              <Menu className="w-5 h-5" />
              Eats Food - Cardápio Digital
            </h3>
          </div>

          {/* Login Google */}
          <div className="bg-white border-2 border-blue-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <LogIn className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Login Rápido</h4>
            </div>
            <p className="text-sm text-slate-600 mb-3">
              Acesso seguro via Google
            </p>
            <div className="bg-white border-2 border-slate-200 p-2 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-xs text-slate-700">Entrar com Google</span>
            </div>
          </div>

          {/* Estoque Sincronizado */}
          <div className="bg-white border-2 border-green-200 p-4 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg text-slate-900 font-medium">Sync em Tempo Real</h4>
            </div>
            <p className="text-sm text-slate-600 mb-3">
              Cardápio atualizado automaticamente
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                <span className="text-sm text-slate-700">Pizza Margherita</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">OK</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg opacity-60">
                <span className="text-sm text-slate-500 line-through">Pizza 4 Queijos</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-xs text-slate-500">OFF</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cardápio Preview */}
          <div className="bg-white border-2 border-slate-200 p-4 rounded-xl">
            <h4 className="text-sm text-slate-600 mb-3">Cardápio Interativo</h4>
            <div className="grid grid-cols-2 gap-2">
              {/* Item 1 */}
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-3 rounded-lg cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-full h-16 bg-gradient-to-br from-orange-300 to-orange-400 rounded-lg mb-2"></div>
                <h5 className="text-xs font-medium text-slate-900 mb-1">Pizza Margherita</h5>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-600">R$ 45</span>
                  <button className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded">
                    +
                  </button>
                </div>
              </div>

              {/* Item 2 */}
              <div className="bg-gradient-to-br from-red-100 to-red-200 p-3 rounded-lg cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-full h-16 bg-gradient-to-br from-red-300 to-red-400 rounded-lg mb-2"></div>
                <h5 className="text-xs font-medium text-slate-900 mb-1">Calabresa</h5>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-600">R$ 48</span>
                  <button className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded">
                    +
                  </button>
                </div>
              </div>

              {/* Item 3 */}
              <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-3 rounded-lg cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-full h-16 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-lg mb-2"></div>
                <h5 className="text-xs font-medium text-slate-900 mb-1">Refrigerante</h5>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-600">R$ 7</span>
                  <button className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded">
                    +
                  </button>
                </div>
              </div>

              {/* Item 4 */}
              <div className="bg-gradient-to-br from-green-100 to-green-200 p-3 rounded-lg cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-full h-16 bg-gradient-to-br from-green-300 to-green-400 rounded-lg mb-2"></div>
                <h5 className="text-xs font-medium text-slate-900 mb-1">Salada</h5>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-600">R$ 28</span>
                  <button className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded">
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Features */}
          <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-4 rounded-xl text-white">
            <div className="flex items-center gap-2 mb-3">
              <Monitor className="w-4 h-4" />
              <h4 className="text-sm font-medium">Plataforma Web</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                <span>100% Web - Sem instalação</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                <span>Responsivo (Desktop & Mobile)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                <span>QR Code para Mesas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}