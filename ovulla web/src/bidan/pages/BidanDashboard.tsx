import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { computeNextKbSchedule, formatIntervalLabel } from '../../utils/cycleHelpers';

export default function BidanDashboard() {
  const { users, konsultasi, edukasi, hasilScreening } = useOvullaStore();

  const riskyScreenings = hasilScreening.filter((s) => s.tingkat_risiko !== 'rendah');
  const kbPatients = users.filter((u) => u.kb_plan);

  const stats = [
    { label: 'Total Pasien', value: String(users.length), description: 'Pasien terhubung dari APK' },
    { label: 'Hasil Screening Berisiko', value: String(riskyScreenings.length), description: 'PCOS / Kesuburan perlu ditinjau' },
    { label: 'Pasien KB Aktif', value: String(kbPatients.length), description: 'Dengan jadwal kontrol/pengingat' },
    { label: 'Catatan Bidan', value: String(edukasi.length), description: 'Saran & tindak lanjut terkirim' },
  ];

  const getUserName = (userId: string) =>
    users.find((u) => u.id === userId)?.nama ?? 'Pasien';

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard Bidan</h1>
          <p style={styles.subtitle}>
            Pantau siklus, jadwal KB, dan hasil screening pasien APK tanpa perlu tanya ulang.
          </p>
        </div>
      </div>

      <div style={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} style={styles.statCard}>
            <span style={styles.statLabel}>{stat.label}</span>
            <h2 style={styles.statValue}>{stat.value}</h2>
            <p style={styles.statDescription}>{stat.description}</p>
          </div>
        ))}
      </div>

      <div style={styles.twoCol}>
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Screening Perlu Ditinjau</h2>
          <p style={styles.sectionSubtitle}>Tersimpan otomatis dari hasil skrining pasien di APK.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {riskyScreenings.map((s) => (
              <div key={s.id} style={styles.listRow}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#011837' }}>
                    {getUserName(s.user_id)} · {s.jenis === 'pcos' ? 'PCOS' : 'Kesuburan'}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                    {s.label} (Skor {s.skor}/{s.skor_maks}) · {s.tanggal_label}
                  </div>
                </div>
                <span
                  style={{
                    ...styles.badge,
                    backgroundColor: s.tingkat_risiko === 'tinggi' ? '#fee2e2' : '#fef3c7',
                    color: s.tingkat_risiko === 'tinggi' ? '#b91c1c' : '#b45309',
                  }}
                >
                  {s.tingkat_risiko === 'tinggi' ? 'Tinggi' : 'Sedang'}
                </span>
              </div>
            ))}
            {riskyScreenings.length === 0 && (
              <p style={{ fontSize: 13, color: '#94a3b8' }}>Tidak ada hasil berisiko saat ini.</p>
            )}
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Jadwal KB Pasien Aktif</h2>
          <p style={styles.sectionSubtitle}>Periode &amp; pengingat dihitung dari tanggal mulai di APK.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {kbPatients.map((u) => {
              const plan = u.kb_plan!;
              const next = computeNextKbSchedule(plan);
              return (
                <div key={u.id} style={styles.listRow}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5, color: '#011837' }}>
                      {u.nama} · {plan.metode_kb}
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                      {formatIntervalLabel(plan.interval_hari)} · Pengingat {plan.jam_pengingat} WIB
                    </div>
                  </div>
                  <span style={styles.badgePink}>{next.nextDateLabel}</span>
                </div>
              );
            })}
            {kbPatients.length === 0 && (
              <p style={{ fontSize: 13, color: '#94a3b8' }}>Belum ada pasien mode Kontrasepsi aktif.</p>
            )}
          </div>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Aktivitas Konsultasi Terbaru</h2>
            <p style={styles.sectionSubtitle}>Ringkasan konsultasi pasien Anda.</p>
          </div>
          <span style={styles.activityCount}>{konsultasi.length} Konsultasi</span>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nama Pasien</th>
                <th style={styles.th}>Topik</th>
                <th style={styles.th}>Tanggal</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {konsultasi.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td style={styles.td}>
                    <div style={styles.patientInfo}>
                      <div style={styles.avatar}>{item.pasien_nama.charAt(0)}</div>
                      <span style={styles.patientName}>{item.pasien_nama}</span>
                    </div>
                  </td>
                  <td style={styles.td}>{item.topik}</td>
                  <td style={styles.td}>{item.tanggal_label}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.badge,
                        backgroundColor:
                          item.status === 'Selesai'
                            ? '#dcfce7'
                            : item.status === 'Menunggu'
                              ? '#fef3c7'
                              : '#fee2e2',
                        color:
                          item.status === 'Selesai'
                            ? '#15803d'
                            : item.status === 'Menunggu'
                              ? '#b45309'
                              : '#b91c1c',
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { width: '100%', maxWidth: 1100 },
  header: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: 800, color: '#011837', margin: 0 },
  subtitle: { fontSize: 13.5, color: '#64748b', marginTop: 6 },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: 16,
    marginBottom: 22,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: '20px 22px',
    border: '1px solid #f0e4e9',
  },
  statLabel: { color: '#64748b', fontSize: 13, fontWeight: 600 },
  statValue: { fontSize: 30, fontWeight: 800, color: '#011837', margin: '10px 0 4px' },
  statDescription: { fontSize: 12, color: '#94a3b8', margin: 0 },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: 18,
    marginBottom: 22,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    border: '1px solid #f0e4e9',
    marginBottom: 18,
  },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 10, flexWrap: 'wrap' },
  sectionTitle: { fontSize: 16.5, fontWeight: 800, color: '#011837', margin: 0 },
  sectionSubtitle: { fontSize: 12, color: '#94a3b8', margin: '4px 0 14px' },
  listRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    padding: '11px 13px',
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    border: '1px solid #eef2f7',
  },
  activityCount: {
    fontSize: 12,
    color: '#dc2e68',
    backgroundColor: '#fce4ec',
    padding: '6px 12px',
    borderRadius: 99,
    fontWeight: 700,
  },
  tableWrapper: { width: '100%', overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 640 },
  th: { padding: '12px 14px', fontSize: 12.5, color: '#64748b', backgroundColor: '#fff7f9', borderBottom: '1px solid #f0e4e9', fontWeight: 700 },
  td: { padding: '13px 14px', fontSize: 13, color: '#475569', borderBottom: '1px solid #f1f5f9' },
  patientInfo: { display: 'flex', alignItems: 'center', gap: 10 },
  avatar: { width: 32, height: 32, borderRadius: '50%', backgroundColor: '#ffe0e9', color: '#dc2e68', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 },
  patientName: { fontWeight: 700, color: '#011837' },
  badge: { padding: '5px 11px', borderRadius: 99, fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' },
  badgePink: { padding: '5px 11px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' },
};
