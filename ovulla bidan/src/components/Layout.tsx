
import React from 'react';

interface LayoutProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  children: React.ReactNode;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'pasien', label: 'Pasien Saya' },
  { id: 'edukasi', label: 'Saran & Edukasi' },
  { id: 'rekomendasi-kb', label: 'Rekomendasi KB' },
  { id: 'riwayat', label: 'Riwayat Konsultasi' },
];

export default function Layout({
  activeMenu,
  setActiveMenu,
  children,
}: LayoutProps) {
  return (
    <div style={styles.container}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <span style={styles.brandWhite}>Ovulla</span>{' '}
          <span style={styles.brandPink}>Bidan</span>
        </div>

        <nav style={styles.nav}>
          {menuItems.map((item) => {
            const isActive = activeMenu === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                style={{
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main style={styles.main}>{children}</main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#fff5f7',
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  },
  sidebar: {
    width: 225,
    backgroundColor: '#131d32',
    padding: '28px 14px',
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
    height: '100vh',
    boxSizing: 'border-box',
    flexShrink: 0,
  },
  brand: {
    fontSize: 21,
    fontWeight: 800,
    padding: '0 12px',
    marginBottom: 30,
    letterSpacing: '-0.3px',
  },
  brandWhite: { color: '#ffffff' },
  brandPink: { color: '#e23b70' },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  navItem: {
    padding: '11px 16px',
    borderRadius: 10,
    border: 'none',
    backgroundColor: 'transparent',
    color: '#cbd5e1',
    fontSize: 14,
    fontWeight: 500,
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  navItemActive: {
    backgroundColor: '#dc2e68',
    color: '#ffffff',
    fontWeight: 600,
  },
  main: {
    flex: 1,
    padding: '36px 40px',
    minWidth: 0,
    boxSizing: 'border-box',
  },
};
