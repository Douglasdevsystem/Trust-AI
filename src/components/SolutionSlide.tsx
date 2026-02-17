import { ShoppingCart, Package, DollarSign, ChefHat, Bell, Utensils, Truck } from 'lucide-react';

export function SolutionSlide() {
  return (
    <div className="h-full bg-white p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto md:overflow-hidden">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <Utensils className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500" />
          <h2 className="text-3xl sm:text-4xl text-slate-900">Trust Eats</h2>
        </div>
        <p className="text-base sm:text-lg md:text-xl text-slate-600">Plataforma de Gestão Inteligente</p>
        <div className="h-1 w-20 sm:w-24 bg-orange-500 rounded-full mt-2"></div>
      </div>
      
      <div className="flex-1 flex flex-col lg:flex-row gap-4 sm:gap-6 overflow-hidden">
        {/* Main Features Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {/* Gestão de Mesas */}
          <div className="bg-blue-50 border-2 border-blue-200 p-4 sm:p-5 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-3">
              <Utensils className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl text-slate-900 mb-2">Gestão de Mesas</h3>
            <p className="text-sm text-slate-600">
              Controle completo de ocupação, pedidos e status em tempo real
            </p>
          </div>

          {/* Delivery */}
          <div className="bg-green-50 border-2 border-green-200 p-4 sm:p-5 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-xl flex items-center justify-center mb-3">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl text-slate-900 mb-2">Delivery</h3>
            <p className="text-sm text-slate-600">
              Integração com plataformas e gestão de entregas otimizada
            </p>
          </div>

          {/* Financeiro */}
          <div className="bg-orange-50 border-2 border-orange-200 p-4 sm:p-5 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-3">
              <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl text-slate-900 mb-2">Financeiro</h3>
            <p className="text-sm text-slate-600">
              Controle de vendas, custos e lucratividade em tempo real
            </p>
          </div>

          {/* Estoque */}
          <div className="bg-blue-50 border-2 border-blue-200 p-4 sm:p-5 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-3">
              <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h3 className="text-lg sm:text-xl text-slate-900 mb-2">Estoque</h3>
            <p className="text-sm text-slate-600">
              Monitoramento automático e previsão de reposição
            </p>
          </div>
        </div>

        {/* Right Column - Alertas em Tempo Real */}
        <div className="lg:w-96 bg-gradient-to-br from-orange-500 to-orange-700 p-4 sm:p-6 rounded-2xl text-white flex flex-col">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
            <Bell className="w-6 h-6 sm:w-7 sm:h-7" />
            <h3 className="text-xl sm:text-2xl font-medium">Alertas em Tempo Real</h3>
          </div>
          
          <div className="flex-1 space-y-3">
            {/* Pedido Atrasado */}
            <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium text-sm sm:text-base">Pedido atrasado</span>
              </div>
              <p className="text-xs sm:text-sm opacity-90 pl-6">Mesa 8 - 18min de atraso</p>
            </div>

            {/* Pedido Novo */}
            <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-medium text-sm sm:text-base">Pedido novo</span>
              </div>
              <p className="text-xs sm:text-sm opacity-90 pl-6">Mesa 15 - Pizza Margherita</p>
            </div>

            {/* Chamar Garçom */}
            <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium text-sm sm:text-base">Chamar garçom</span>
              </div>
              <p className="text-xs sm:text-sm opacity-90 pl-6">Mesa 3 - Autoatendimento</p>
            </div>

            {/* Fechar Comanda */}
            <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium text-sm sm:text-base">Fechar comanda</span>
              </div>
              <p className="text-xs sm:text-sm opacity-90 pl-6">Mesa 12 - Solicita conta</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}