
import { useState } from 'react';
import { KONSULTASI_DATA } from '../data/mockData';
import type { KonsultasiRecord } from '../types/ovulla';

export default function RiwayatKonsultasi() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selected, setSelected] = useState<KonsultasiRecord | null>(null);

  const [consultations] = useState<KonsultasiRecord[]>(KONSULTASI_DATA);

  const filteredConsultations = consultations.filter((item) => {
    const matchSearch =
      item.pasien_nama.toLowerCase().includes(search.toLowerCase()) ||
      item.topik.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      filterStatus === 'Semua' || item.status === filterStatus;

    return matchSearch && matchStatus;
  });

  const total = consultations.length;
  const selesai = consultations.filter(
    (item) => item.status === 'Selesai'
  ).length;
  const dibatalkan = consultations.filter(
    (item) => item.status === 'Dibatalkan'
  ).length;

  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      padding: '30px',
      backgroundColor: 'transparent',
      minHeight: '100vh',
      fontFamily: 'Inter, Arial, sans-serif',
      color: '#131d32',
    },
    header: {
      marginBottom: '25px',
    },
    title: {
      fontSize: '25px',
      fontWeight: 700,
      margin: '0 0 8px',
    },
    subtitle: {
      color: '#7b8495',
      fontSize: '14px',
      margin: 0,
    },
    stats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
      gap: '18px',
      marginBottom: '25px',
    },
    statCard: {
      backgroundColor: '#fff',
      padding: '22px',
      borderRadius: '12px',
      border: '1px solid #edf0f5',
    },
    statLabel: {
      color: '#7b8495',
      fontSize: '13px',
      marginBottom: '10px',
    },
    statValue: {
      fontSize: '27px',
      fontWeight: 700,
    },
    content: {
      backgroundColor: '#fff',
      borderRadius: '12px',
      padding: '22px',
      border: '1px solid #edf0f5',
    },
    toolbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '12px',
      flexWrap: 'wrap',
      marginBottom: '20px',
    },
    search: {
      padding: '11px 14px',
      border: '1px solid #e2e5eb',
      borderRadius: '8px',
      fontSize: '13px',
      width: '260px',
      maxWidth: '100%',
      outline: 'none',
    },
    select: {
      padding: '11px 14px',
      border: '1px solid #e2e5eb',
      borderRadius: '8px',
      fontSize: '13px',
      backgroundColor: '#fff',
      outline: 'none',
    },
    tableWrapper: {
      overflowX: 'auto',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      minWidth: '750px',
    },
    th: {
      textAlign: 'left',
      padding: '14px 12px',
      fontSize: '12px',
      color: '#7b8495',
      backgroundColor: '#f8f9fc',
      borderBottom: '1px solid #edf0f5',
      fontWeight: 600,
    },
    td: {
      padding: '16px 12px',
      fontSize: '13px',
      borderBottom: '1px solid #f0f1f5',
    },
    button: {
      backgroundColor: '#fff5f7',
      color: '#dc2e68',
      border: 'none',
      padding: '8px 13px',
      borderRadius: '7px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: 600,
    },
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(19,29,50,0.45)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      zIndex: 1000,
    },
    modal: {
      backgroundColor: '#fff',
      width: '100%',
      maxWidth: '520px',
      borderRadius: '14px',
      padding: '25px',
      boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
    },
    closeButton: {
      backgroundColor: '#f1f2f5',
      border: 'none',
      borderRadius: '7px',
      padding: '9px 15px',
      cursor: 'pointer',
      color: '#555',
    },
  };

  const getStatusStyle = (status: string): React.CSSProperties => ({
    backgroundColor: status === 'Selesai' ? '#e8f7ef' : '#fff0f0',
    color: status === 'Selesai' ? '#24945b' : '#d94b4b',
    padding: '6px 10px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 600,
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Riwayat Konsultasi</h1>
        <p style={styles.subtitle}>
          Lihat dan pantau riwayat konsultasi pasien yang telah dilakukan.
        </p>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Konsultasi</div>
          <div style={styles.statValue}>{total}</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statLabel}>Konsultasi Selesai</div>
          <div style={{ ...styles.statValue, color: '#24945b' }}>
            {selesai}
          </div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statLabel}>Konsultasi Dibatalkan</div>
          <div style={{ ...styles.statValue, color: '#dc4b4b' }}>
            {dibatalkan}
          </div>
        </div>
      </div>

      <div style={styles.content}>
        <div style={styles.toolbar}>
          <h3 style={{ margin: 0, fontSize: '16px' }}>
            Daftar Riwayat Konsultasi
          </h3>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Cari nama pasien atau topik..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.search}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={styles.select}
            >
              <option value="Semua">Semua Status</option>
              <option value="Selesai">Selesai</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
          </div>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>No.</th>
                <th style={styles.th}>Nama Pasien</th>
                <th style={styles.th}>Tanggal</th>
                <th style={styles.th}>Waktu</th>
                <th style={styles.th}>Topik Konsultasi</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredConsultations.length > 0 ? (
                filteredConsultations.map((item, index) => (
                  <tr key={item.id}>
                    <td style={styles.td}>{index + 1}</td>
                    <td style={{ ...styles.td, fontWeight: 600 }}>
                      {item.pasien_nama}
                    </td>
                    <td style={styles.td}>{item.tanggal_label}</td>
                    <td style={styles.td}>{item.waktu}</td>
                    <td style={styles.td}>{item.topik}</td>
                    <td style={styles.td}>
                      <span style={getStatusStyle(item.status)}>
                        {item.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <button
                        style={styles.button}
                        onClick={() => setSelected(item)}
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      ...styles.td,
                      textAlign: 'center',
                      color: '#9299a6',
                      padding: '30px',
                    }}
                  >
                    Riwayat konsultasi tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelected(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '18px' }}>
                Detail Konsultasi
              </h3>

              <button
                style={styles.closeButton}
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <p style={{ color: '#7b8495', fontSize: '12px' }}>
                Nama Pasien
              </p>
              <strong>{selected.pasien_nama}</strong>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '15px',
                marginBottom: '15px',
              }}
            >
              <div>
                <p style={{ color: '#7b8495', fontSize: '12px' }}>
                  Tanggal
                </p>
                <strong>{selected.tanggal_label}</strong>
              </div>

              <div>
                <p style={{ color: '#7b8495', fontSize: '12px' }}>
                  Waktu
                </p>
                <strong>{selected.waktu}</strong>
              </div>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <p style={{ color: '#7b8495', fontSize: '12px' }}>
                Topik Konsultasi
              </p>
              <strong>{selected.topik}</strong>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <p style={{ color: '#7b8495', fontSize: '12px' }}>
                Status
              </p>
              <span style={getStatusStyle(selected.status)}>
                {selected.status}
              </span>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ color: '#7b8495', fontSize: '12px' }}>
                Catatan Konsultasi
              </p>
              <div
                style={{
                  backgroundColor: '#fff5f7',
                  padding: '14px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  lineHeight: 1.7,
                }}
              >
                {selected.catatan}
              </div>
            </div>

            <button
              onClick={() => setSelected(null)}
              style={{
                width: '100%',
                padding: '11px',
                border: 'none',
                borderRadius: '8px',
                backgroundColor: '#131d32',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
