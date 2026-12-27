import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';

export default function BidanMitra() {
  const { bidans, toggleBidanStatus } = useOvullaStore();

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Bidan Mitra</h1>
        <p style={styles.subtitle}>
          Verifikasi dan kelola daftar bidan mitra (termasuk pendaftaran baru dari Landing Page).
        </p>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Bidan</th>
              <th style={styles.th}>No. STR</th>
              <th style={styles.th}>Lokasi Praktik</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {bidans.map((b, i) => (
              <tr key={b.id} style={{ borderBottom: i === bidans.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#011837' }}>{b.nama}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{b.no_str}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{b.lokasi_praktik}</td>
                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.badge,
                      backgroundColor: b.status === 'Terverifikasi' ? '#fce4ec' : '#e8edf5',
                      color: b.status === 'Terverifikasi' ? '#d82b68' : '#52607a',
                    }}
                  >
                    {b.status}
                  </span>
                </td>
                <td style={styles.td}>
                  <button
                    onClick={() => toggleBidanStatus(b.id)}
                    style={b.status === 'Terverifikasi' ? styles.btnCopot : styles.btnPasang}
                  >
                    {b.status === 'Terverifikasi' ? 'Nonaktifkan' : 'Verifikasi'}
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
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 720 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '16px 22px', fontSize: 13, fontWeight: 600 },
  td: { padding: '16px 22px', fontSize: 13.5 },
  badge: { padding: '5px 14px', borderRadius: 99, fontSize: 12, fontWeight: 700 },
  btnPasang: { padding: '8px 16px', borderRadius: 8, border: 'none', backgroundColor: '#dc2e68', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' },
  btnCopot: { padding: '8px 16px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' },
};
