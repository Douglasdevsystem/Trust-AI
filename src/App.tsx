import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CoverSlide } from './components/CoverSlide';
import { ProblemSlide } from './components/ProblemSlide';
import { SolutionSlide } from './components/SolutionSlide';
import { AIServiceSlide } from './components/AIServiceSlide';
import { ProductSlide } from './components/ProductSlide';
import { IntegrationSlide } from './components/IntegrationSlide';
import { ScenarioSlide } from './components/ScenarioSlide';
import { AnaliseSlide } from './components/AnaliseSlide';
import { PlanosSlide } from './components/PlanosSlide';
import { CenarioClienteSlide } from './components/CenarioClienteSlide';
import { TesteSlide } from './components/TesteSlide';
import { TicketProvider } from './contexts/TicketContext';

const sections = [
  { id: 'inicio', component: CoverSlide, title: 'Início' },
  { id: 'conceito', component: ProblemSlide, title: 'Conceito' },
  { id: 'plataforma', component: SolutionSlide, title: 'Plataforma' },
  { id: 'ia-atendimento', component: AIServiceSlide, title: 'IA & Atendimento' },
  { id: 'produto', component: ProductSlide, title: 'Produto' },
  { id: 'integracoes', component: IntegrationSlide, title: 'Integrações' },
  { id: 'cenario', component: ScenarioSlide, title: 'Cenário' },
  { id: 'analise', component: AnaliseSlide, title: 'Análise' },
  { id: 'cenario-cliente', component: CenarioClienteSlide, title: 'Cenário Cliente' },
  { id: 'planos', component: PlanosSlide, title: 'Planos' },
  { id: 'teste', component: TesteSlide, title: 'Teste Grátis' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <TicketProvider>
      <div className="min-h-screen bg-white">
        {/* Header / Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">T</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  TRUST AI
                </span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="px-4 py-2 text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    {section.title}
                  </button>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="lg:hidden py-4 border-t">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            )}
          </nav>
        </header>

        {/* Main Content */}
        <main className="pt-16">
          {sections.map((section) => {
            const SectionComponent = section.component;
            return (
              <section
                key={section.id}
                id={section.id}
                className="min-h-screen w-full"
              >
                <SectionComponent />
              </section>
            );
          })}
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg">T</span>
                </div>
                <div>
                  <p className="font-bold">TRUST AI</p>
                  <p className="text-sm text-slate-400">Transformando o futuro da gestão de restaurantes</p>
                </div>
              </div>
              <div className="text-sm text-slate-400">
                © 2026 Trust AI. Todos os direitos reservados.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </TicketProvider>
  );
}