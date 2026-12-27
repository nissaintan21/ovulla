import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';

export default function Mode() {
  const { modes, toggleModeStatus } = useOvullaStore();

  const toggleMode = (id: string) => toggleModeStatus(id);

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Mode</h1>
        <p style={styles.subtitle}>Atur mode utama yang tersedia di aplikasi Ovulla.</p>
      </div>

      <div style={styles.grid}>
        {modes.map((m) => (
          <div key={m.id} style={styles.card}>
            <div style={styles.cardTop}>
              <h3 style={styles.modeName}>{m.nama}</h3>
              <span
                style={{
                  ...styles.badge,
                  backgroundColor: m.aktif ? '#fce4ec' : '#e8edf5',
                  color: m.aktif ? '#d82b68' : '#52607a',
                }}
              >
                {m.aktif ? 'Aktif' : 'Nonaktif'}
              </span>
            </div>
            <p style={styles.desc}>{m.deskripsi}</p>
            <button
              onClick={() => toggleMode(m.id)}
              style={m.aktif ? styles.btnCopot : styles.btnPasang}
            >
              {m.aktif ? 'Nonaktifkan' : 'Aktifkan'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#131d32' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 24, border: '1px solid #f4e6ea', display: 'flex', flexDirection: 'column', gap: 12 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  modeName: { margin: 0, fontSize: 18, fontWeight: 700, color: '#131d32' },
  desc: { margin: 0, fontSize: 13.5, color: '#64748b', lineHeight: 1.5, flex: 1 },
  badge: { padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600 },
  btnPasang: { padding: '9px 16px', borderRadius: 8, border: 'none', backgroundColor: '#dc2e68', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start' },
  btnCopot: { padding: '9px 16px', borderRadius: 8, border: '1px solid #475569', backgroundColor: '#fff', color: '#1e293b', fontSize: 13, fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start' },
};