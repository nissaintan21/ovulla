import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { MODE_LABELS } from '../../types/ovulla';

export default function Pengguna() {
  const { users } = useOvullaStore();

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Pengguna</h1>
        <p style={styles.subtitle}>Daftar pengguna aplikasi Ovulla beserta mode aktifnya.</p>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Mode Aktif</th>
              <th style={styles.th}>Pola Siklus</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} style={{ borderBottom: i === users.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#011837' }}>{u.nama}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{u.email}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{MODE_LABELS[u.mode_aktif]}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{u.pola_siklus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 620 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '16px 22px', fontSize: 13, fontWeight: 600 },
  td: { padding: '16px 22px', fontSize: 13.5 },
  badge: { padding: '5px 14px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 12, fontWeight: 700 },
};
