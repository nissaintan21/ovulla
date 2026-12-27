import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';

export default function Dashboard() {
  const { users, bidans, hasilScreening, cerita } = useOvullaStore();

  const stats = [
    { label: 'Total Pengguna', value: String(users.length), color: '#011837' },
    {
      label: 'Bidan Mitra Aktif',
      value: String(bidans.filter((b) => b.status === 'Terverifikasi').length),
      color: '#dc2e68',
    },
    { label: 'Model ML Aktif', value: '2', color: '#011837' },
    { label: 'Total Skrining', value: String(hasilScreening.length), color: '#dc2e68' },
  ];

  const pendingBidans = bidans.filter((b) => b.status === 'Menunggu').length;
  const recentActivities = [
    {
      id: 1,
      title:
        pendingBidans > 0
          ? `${pendingBidans} bidan mitra menunggu verifikasi Admin`
          : 'Semua bidan mitra sudah terverifikasi',
      time: 'Status terbaru',
      tag: 'Bidan',
    },
    {
      id: 2,
      title: 'Model PCOS (SVM Linear) & Kesuburan (RF) aktif di Admin & APK',
      time: 'Sinkronisasi ONNX',
      tag: 'Model ML',
    },
    {
      id: 3,
      title: `${cerita.length} cerita komunitas aktif untuk dimoderasi`,
      time: 'Komunitas Ovulla',
      tag: 'Cerita',
    },
  ];

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Dashboard Admin</h1>
        <p style={styles.subtitle}>
          Ringkasan aktivitas dan status ekosistem Ovulla (APK, Admin, Bidan Mitra).
        </p>
      </div>

      <div style={styles.kpiRow}>
        {stats.map((item) => (
          <div key={item.label} style={styles.kpiCard}>
            <div style={styles.kpiLabel}>{item.label}</div>
            <div style={{ ...styles.kpiValue, color: item.color }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Aktivitas Terbaru</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {recentActivities.map((act) => (
            <div key={act.id} style={styles.activityItem}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1e293b' }}>
                  {act.title}
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                  {act.time}
                </div>
              </div>
              <span style={styles.badge}>{act.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  kpiRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 18,
    marginBottom: 24,
  },
  kpiCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: '20px 24px',
    border: '1px solid #f0e4e9',
    boxShadow: '0 4px 16px rgba(1,24,55,0.03)',
  },
  kpiLabel: { fontSize: 13, color: '#64748b', marginBottom: 6, fontWeight: 600 },
  kpiValue: { fontSize: 30, fontWeight: 800 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    border: '1px solid #f0e4e9',
    boxShadow: '0 4px 16px rgba(1,24,55,0.03)',
  },
  cardTitle: { margin: '0 0 18px 0', fontSize: 16, fontWeight: 700, color: '#011837' },
  activityItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 14,
    borderBottom: '1px solid #f1f5f9',
  },
  badge: {
    padding: '4px 12px',
    borderRadius: 99,
    backgroundColor: '#fce4ec',
    color: '#dc2e68',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
  },
};
