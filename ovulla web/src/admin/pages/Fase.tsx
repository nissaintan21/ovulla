import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';

export default function Fase() {
  const { fases } = useOvullaStore();
  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Fase</h1>
        <p style={styles.subtitle}>Master data fase siklus menstruasi yang ditampilkan di aplikasi.</p>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Fase</th>
              <th style={styles.th}>Rentang Hari</th>
              <th style={styles.th}>Ringkasan</th>
            </tr>
          </thead>
          <tbody>
            {fases.map((f, i) => (
              <tr key={f.id} style={{ borderBottom: i === fases.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#131d32' }}>{f.nama}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{f.rentang_hari}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{f.ringkasan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#131d32' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid #f4e6ea' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  theadRow: { backgroundColor: '#131d32', color: '#fff' },
  th: { padding: '16px 22px', fontSize: 13, fontWeight: 600 },
  td: { padding: '18px 22px', fontSize: 13.5 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 600 },
};