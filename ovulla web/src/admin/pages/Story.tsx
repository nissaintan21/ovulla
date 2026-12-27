import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';

export default function Cerita() {
  const { cerita: posts, deleteCerita } = useOvullaStore();

  const handleDelete = (id: string) => deleteCerita(id);

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Cerita</h1>
        <p style={styles.subtitle}>Moderasi postingan dan cerita pengguna di komunitas Ovulla.</p>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Judul Cerita</th>
              <th style={styles.th}>Penulis</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Tanggal</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: i === posts.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 500, color: '#1e293b' }}>{p.judul}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{p.penulis}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{p.kategori}</span>
                </td>
                <td style={{ ...styles.td, color: '#64748b' }}>{p.tanggal_label}</td>
                <td style={styles.td}>
                  <button style={styles.btnHapus} onClick={() => handleDelete(p.id)}>
                    Hapus
                  </button>
                </td>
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
  btnHapus: { padding: '8px 14px', borderRadius: 8, border: '1px solid #f7d6e0', backgroundColor: '#fff', color: '#dc2e68', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' },
};