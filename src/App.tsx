import { useKV } from '@github/spark/hooks';
import { AppSidebar } from '@/components/AppSidebar';
import { AppHeader } from '@/components/AppHeader';
import { DashboardView } from '@/views/DashboardView';
import { MotoristasView } from '@/views/MotoristasView';
import { VeiculosView } from '@/views/VeiculosView';
import { JornadasView } from '@/views/JornadasView';
import { AbastecimentosView } from '@/views/AbastecimentosView';
import { ManutencoesView } from '@/views/ManutencoesView';
import { MetasView } from '@/views/MetasView';
import { RelatoriosView } from '@/views/RelatoriosView';
import { ConfiguracoesView } from '@/views/ConfiguracoesView';
import { PlaceholderView } from '@/views/PlaceholderView';
import { mockGpsAlerts } from '@/lib/mockData';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeView, setActiveView] = useKV('app-active-view', 'dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'motoristas':
        return <MotoristasView />;
      case 'veiculos':
        return <VeiculosView />;
      case 'jornadas':
        return <JornadasView />;
      case 'abastecimentos':
        return <AbastecimentosView />;
      case 'manutencoes':
        return <ManutencoesView />;
      case 'metas':
        return <MetasView />;
      case 'relatorios':
        return <RelatoriosView />;
      case 'configuracoes':
        return <ConfiguracoesView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar activeView={activeView || 'dashboard'} onNavigate={setActiveView} />
      
      <div className="flex-1 flex flex-col ml-64">
        <AppHeader alertCount={mockGpsAlerts.length} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default App;