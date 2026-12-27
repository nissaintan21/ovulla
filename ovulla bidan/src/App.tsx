
import { useState } from 'react';
import Layout from './components/Layout';
import BidanDashboard from './pages/BidanDashboard';
import PasienSaya from './pages/Pasien';
import SaranEdukasi from './pages/SaranEdukasi';
import RekomendasiKB from './pages/RekomendasiKB';
import RiwayatKonsultasi from './pages/RiwayatKonsultasi';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('landing');

  const renderPage = () => {
    switch (activeMenu) {
      case 'landing':
        return (
          <LandingPage
            onLogin={() => setActiveMenu('login')}
          />
        );

      case 'login':
  return (
    <Login
      onLogin={() => setActiveMenu('dashboard')}
    />
  );

      case 'dashboard':
        return <BidanDashboard />;

      case 'pasien':
        return <PasienSaya />;

      case 'edukasi':
        return <SaranEdukasi />;

      case 'rekomendasi-kb':
        return <RekomendasiKB />;

      case 'riwayat':
        return <RiwayatKonsultasi />;

      default:
        return <LandingPage
          onLogin={() => setActiveMenu('login')}
        />;
    }
  };

  if (activeMenu === 'landing' || activeMenu === 'login') {
    return renderPage();
  }

  return (
    <Layout
      activeMenu={activeMenu}
      setActiveMenu={setActiveMenu}
    >
      {renderPage()}
    </Layout>
  );
}
