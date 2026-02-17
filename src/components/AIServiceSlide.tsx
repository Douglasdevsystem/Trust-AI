import { MessageSquare, Bot, Menu, ShoppingBag, LogIn, Package, Bell } from 'lucide-react';

export function AIServiceSlide() {
  return (
    <div className="h-full bg-gradient-to-br from-purple-600 to-purple-800 p-4 sm:p-6 md:p-8 flex flex-col overflow-y-auto md:overflow-hidden">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-white mb-2">IA & Atendimento</h2>
        <p className="text-base sm:text-lg md:text-xl text-purple-100">Automatização inteligente para o seu restaurante</p>
        <div className="h-1 w-24 sm:w-32 bg-white rounded-full mt-2 sm:mt-3"></div>
      </div>
      
      <div className="flex-1 flex flex-col lg:flex-row gap-4 sm:gap-6">
        {/* Left Column - IA e Atendimento */}
        <div className="flex-1 flex flex-col gap-6">
          {/* IA + Chatbot Humanizado */}
          <div className="bg-white p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl text-slate-900">Chatbot IA</h3>
                <p className="text-sm text-slate-600">Atendimento 24/7 humanizado e inteligente</p>
              </div>
            </div>
            
            {/* Chat Preview */}
            <div className="bg-slate-50 p-4 rounded-xl">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="bg-purple-500 text-white px-4 py-2 rounded-2xl rounded-tl-sm text-sm">
                    Olá! Como posso ajudar?
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <div className="bg-white px-4 py-2 rounded-2xl rounded-tr-sm text-sm text-slate-900 border">
                    Quero fazer um pedido
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Canal */}
          <div className="bg-white p-6 rounded-2xl flex-1">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl text-slate-900">Multi-Canal</h3>
            </div>
            
            <div className="flex justify-center gap-6">
              {/* WhatsApp */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <span className="text-sm text-slate-700 font-medium">WhatsApp</span>
              </div>

              {/* Instagram */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <span className="text-sm text-slate-700 font-medium">Instagram</span>
              </div>

              {/* Facebook */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <span className="text-sm text-slate-700 font-medium">Facebook</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Alertas em Tempo Real */}
        <div className="w-96 bg-gradient-to-br from-orange-500 to-orange-700 p-6 rounded-2xl text-white flex flex-col">
          <div className="flex items-center gap-3 mb-5">
            <Bell className="w-7 h-7" />
            <h3 className="text-2xl font-medium">Alertas em Tempo Real</h3>
          </div>
          
          <div className="flex-1 space-y-3">
            {/* Pedido Atrasado */}
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium">Pedido atrasado</span>
              </div>
              <p className="text-sm opacity-90 pl-6">Mesa 8 - 18min de atraso</p>
            </div>

            {/* Pedido Novo */}
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-medium">Pedido novo</span>
              </div>
              <p className="text-sm opacity-90 pl-6">Mesa 15 - Pizza Margherita</p>
            </div>

            {/* Chamar Garçom */}
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium">Chamar garçom</span>
              </div>
              <p className="text-sm opacity-90 pl-6">Mesa 3 - Autoatendimento</p>
            </div>

            {/* Fechar Comanda */}
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span className="font-medium">Fechar comanda</span>
              </div>
              <p className="text-sm opacity-90 pl-6">Mesa 12 - Solicita conta</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}