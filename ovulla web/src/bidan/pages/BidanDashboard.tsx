import React from 'react';
import {
  EDUKASI_BIDAN_DATA,
  KONSULTASI_DATA,
  USERS_DATA,
} from '../data/mockData';

export default function BidanDashboard() {
  const stats = [
    {
      label: 'Total Pasien Saya',
      value: String(USERS_DATA.length),
      description: 'Pasien yang ditangani',
    },
    {
      label: 'Konsultasi Hari Ini',
      value: String(KONSULTASI_DATA.length),
      description: 'Jadwal konsultasi hari ini',
    },
    {
      label: 'Menunggu Tanggapan',
      value: String(KONSULTASI_DATA.filter((k) => k.status === 'Menunggu').length),
      description: 'Konsultasi belum ditanggapi',
    },
    {
      label: 'Edukasi Diberikan',
      value: String(EDUKASI_BIDAN_DATA.length),
      description: 'Total edukasi kepada pasien',
    },
  ];

  const activities = KONSULTASI_DATA.slice(0, 4).map((item) => ({
    name: item.pasien_nama,
    activity: item.topik,
    date: item.tanggal_label,
    status: item.status,
  }));

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard Bidan</h1>
          <p style={styles.subtitle}>
            Selamat datang kembali! Berikut ringkasan aktivitas Anda.
          </p>
        </div>

      </div>

      {/* Statistics */}
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} style={styles.statCard}>
            <div style={styles.statTop}>
              <span style={styles.statLabel}>{stat.label}</span>
            </div>

            <h2 style={styles.statValue}>{stat.value}</h2>
            <p style={styles.statDescription}>{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Activity */}
      <div style={styles.activityCard}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Aktivitas Konsultasi Terbaru</h2>
            <p style={styles.sectionSubtitle}>
              Ringkasan aktivitas konsultasi pasien Anda.
            </p>
          </div>

          <span style={styles.activityCount}>
            {activities.length} Aktivitas
          </span>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nama Pasien</th>
                <th style={styles.th}>Aktivitas</th>
                <th style={styles.th}>Tanggal</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>

            <tbody>
              {activities.map((item, index) => (
                <tr key={index}>
                  <td style={styles.td}>
                    <div style={styles.patientInfo}>
                      <div style={styles.avatar}>
                        {item.name.charAt(0)}
                      </div>
                      <span style={styles.patientName}>{item.name}</span>
                    </div>
                  </td>

                  <td style={styles.td}>{item.activity}</td>
                  <td style={styles.td}>{item.date}</td>

                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.status,
                        ...(item.status === 'Selesai'
                          ? styles.statusDone
                          : styles.statusPending),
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

      {/* Information */}
      <div style={styles.infoCard}>
        <div style={styles.infoIcon}>💗</div>
        <div>
          <h3 style={styles.infoTitle}>Tetap dampingi pasien Anda</h3>
          <p style={styles.infoText}>
            Berikan informasi dan edukasi kesehatan reproduksi yang tepat
            untuk membantu pasien memahami kondisi serta kebutuhan mereka.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: '100%',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    flexWrap: 'wrap',
    gap: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 800,
    color: '#131d32',
    margin: 0,
  },
  subtitle: {
    fontSize: 14,
    color: '#7b8494',
    marginTop: 8,
  },
  dateBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#ffffff',
    padding: '11px 16px',
    borderRadius: 10,
    color: '#475569',
    fontSize: 13,
    fontWeight: 600,
    boxShadow: '0 2px 8px rgba(19,29,50,0.04)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: 18,
    marginBottom: 28,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: '22px 23px',
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
    border: '1px solid #fce7ed',
  },
  statTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  statLabel: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: 600,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#fff0f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 19,
  },
  statValue: {
    fontSize: 30,
    fontWeight: 800,
    color: '#131d32',
    margin: '17px 0 5px',
  },
  statDescription: {
    fontSize: 12,
    color: '#94a3b8',
    margin: 0,
  },
  activityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 24,
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
    border: '1px solid #fce7ed',
    marginBottom: 24,
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 750,
    color: '#131d32',
    margin: 0,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 7,
  },
  activityCount: {
    fontSize: 12,
    color: '#dc2e68',
    backgroundColor: '#fff0f4',
    padding: '7px 12px',
    borderRadius: 20,
    fontWeight: 600,
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    minWidth: 650,
  },
  th: {
    padding: '13px 12px',
    fontSize: 12,
    color: '#64748b',
    backgroundColor: '#fff7f9',
    borderBottom: '1px solid #fce7ed',
    fontWeight: 700,
  },
  td: {
    padding: '15px 12px',
    fontSize: 13,
    color: '#475569',
    borderBottom: '1px solid #f1f5f9',
  },
  patientInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    backgroundColor: '#ffe0e9',
    color: '#dc2e68',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: 13,
  },
  patientName: {
    fontWeight: 650,
    color: '#131d32',
  },
  status: {
    display: 'inline-block',
    padding: '6px 11px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  },
  statusDone: {
    color: '#15803d',
    backgroundColor: '#dcfce7',
  },
  statusPending: {
    color: '#b45309',
    backgroundColor: '#fef3c7',
  },
  infoCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 15,
    backgroundColor: '#fff0f4',
    border: '1px solid #fbd5e1',
    padding: 20,
    borderRadius: 14,
  },
  infoIcon: {
    fontSize: 25,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 750,
    color: '#131d32',
    margin: '0 0 7px',
  },
  infoText: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 1.7,
    margin: 0,
  },
};
