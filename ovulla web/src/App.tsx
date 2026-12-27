import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ModelManagement from './pages/ModelManagement';
import Pertanyaan from './pages/Question';
import Mode from './pages/Mode';
import AlatKB from './pages/AlatKB';
import Cerita from './pages/Story';
import Fase from './pages/Fase';
import BidanMitra from './pages/Bidan';
import Pengguna from './pages/User';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('models');

  const renderPage = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard />;
      case 'models':
        return <ModelManagement />;
      case 'pertanyaan':
        return <Pertanyaan />;
      case 'mode':
        return <Mode />;
      case 'alat-kb':
        return <AlatKB />;
      case 'cerita':
        return <Cerita />;
      case 'fase':
        return <Fase />;
      case 'bidan':
        return <BidanMitra />;
      case 'pengguna':
        return <Pengguna />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeMenu={activeMenu} setActiveMenu={setActiveMenu}>
      {renderPage()}
    </Layout>
  );
}