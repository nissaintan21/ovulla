
import React, { useState } from 'react';
import { USERS_DATA } from '../data/mockData';
import type { UserRecord } from '../types/ovulla';

const patients: UserRecord[] = USERS_DATA;

export default function PasienSaya() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selectedPatient, setSelectedPatient] = useState<UserRecord | null>(null);

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.nama
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === 'Semua' || patient.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Pasien Saya</h1>
          <p style={styles.subtitle}>
            Kelola dan pantau informasi pasien yang Anda tangani.
          </p>
        </div>

        <div style={styles.totalBadge}>
          👥 {patients.length} Pasien
        </div>
      </div>

      {/* Summary */}
      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <p style={styles.summaryLabel}>Total Pasien</p>
          <h2 style={styles.summaryValue}>{patients.length}</h2>
        </div>

        <div style={styles.summaryCard}>
          <p style={styles.summaryLabel}>Pasien Aktif</p>
          <h2 style={styles.summaryValue}>
            {patients.filter((p) => p.status === 'Aktif').length}
          </h2>
        </div>

        <div style={styles.summaryCard}>
          <p style={styles.summaryLabel}>Pasien Tidak Aktif</p>
          <h2 style={styles.summaryValue}>
            {patients.filter((p) => p.status === 'Tidak Aktif').length}
          </h2>
        </div>
      </div>

      {/* Patient Table */}
      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Daftar Pasien</h2>
            <p style={styles.sectionSubtitle}>
              Daftar pasien yang ditugaskan kepada Anda oleh Admin.
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div style={styles.filterContainer}>
          <div style={styles.searchBox}>
            <span>🔍</span>
            <input
              type="text"
              placeholder="Cari nama pasien..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={styles.select}
          >
            <option value="Semua">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Tidak Aktif">Tidak Aktif</option>
          </select>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Pasien</th>
                <th style={styles.th}>Usia</th>
                <th style={styles.th}>Siklus Menstruasi</th>
                <th style={styles.th}>Konsultasi Terakhir</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td style={styles.td}>
                      <div style={styles.patientInfo}>
                        <div style={styles.avatar}>
                          {patient.nama.charAt(0)}
                        </div>
                        <div>
                          <p style={styles.patientName}>{patient.nama}</p>
                          <p style={styles.patientEmail}>{patient.email}</p>
                        </div>
                      </div>
                    </td>

                    <td style={styles.td}>{patient.usia} Tahun</td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.cycleBadge,
                          ...(patient.pola_siklus === 'Teratur'
                            ? styles.regular
                            : styles.irregular),
                        }}
                      >
                        {patient.pola_siklus}
                      </span>
                    </td>

                    <td style={styles.td}>{patient.konsultasi_terakhir}</td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.statusBadge,
                          ...(patient.status === 'Aktif'
                            ? styles.active
                            : styles.inactive),
                        }}
                      >
                        {patient.status}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <button
                        onClick={() => setSelectedPatient(patient)}
                        style={styles.detailButton}
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={styles.empty}>
                    Pasien tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelectedPatient(null)}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Detail Pasien</h2>
              <button
                onClick={() => setSelectedPatient(null)}
                style={styles.closeButton}
              >
                ✕
              </button>
            </div>

            <div style={styles.profile}>
              <div style={styles.largeAvatar}>
                {selectedPatient.nama.charAt(0)}
              </div>
              <h3 style={styles.profileName}>{selectedPatient.nama}</h3>
              <span style={styles.profileStatus}>
                {selectedPatient.status}
              </span>
            </div>

            <div style={styles.detailList}>
              <DetailItem label="Usia" value={`${selectedPatient.usia} Tahun`} />
              <DetailItem label="Nomor Telepon" value={selectedPatient.no_telepon} />
              <DetailItem label="Email" value={selectedPatient.email} />
              <DetailItem label="Siklus Menstruasi" value={selectedPatient.pola_siklus} />
              <DetailItem
                label="Konsultasi Terakhir"
                value={selectedPatient.konsultasi_terakhir}
              />
            </div>

            <button
              onClick={() => setSelectedPatient(null)}
              style={styles.closeModalButton}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.detailItem}>
      <span style={styles.detailLabel}>{label}</span>
      <span style={styles.detailValue}>{value}</span>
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
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 28,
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
  totalBadge: {
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    padding: '10px 15px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 700,
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: 18,
    marginBottom: 25,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    padding: '20px 22px',
    borderRadius: 13,
    border: '1px solid #fce7ed',
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
  },
  summaryLabel: {
    color: '#64748b',
    fontSize: 13,
    margin: 0,
  },
  summaryValue: {
    color: '#131d32',
    fontSize: 28,
    fontWeight: 800,
    margin: '12px 0 0',
  },
  tableCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 14,
    border: '1px solid #fce7ed',
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
  },
  tableHeader: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    color: '#131d32',
    fontWeight: 750,
    margin: 0,
  },
  sectionSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 7,
  },
  filterContainer: {
    display: 'flex',
    gap: 12,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    border: '1px solid #e2e8f0',
    borderRadius: 9,
    padding: '0 13px',
    flex: 1,
    minWidth: 200,
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    padding: '11px 0',
    width: '100%',
    fontSize: 13,
    color: '#334155',
    backgroundColor: 'transparent',
  },
  select: {
    border: '1px solid #e2e8f0',
    borderRadius: 9,
    padding: '10px 13px',
    color: '#475569',
    fontSize: 13,
    backgroundColor: '#ffffff',
    outline: 'none',
    cursor: 'pointer',
  },
  tableWrapper: {
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    minWidth: 850,
  },
  th: {
    padding: '13px 12px',
    backgroundColor: '#fff7f9',
    color: '#64748b',
    fontSize: 12,
    fontWeight: 700,
    borderBottom: '1px solid #fce7ed',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '14px 12px',
    color: '#475569',
    fontSize: 12,
    borderBottom: '1px solid #f1f5f9',
    whiteSpace: 'nowrap',
  },
  patientInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    backgroundColor: '#ffe0e9',
    color: '#dc2e68',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
  },
  patientName: {
    fontSize: 12,
    fontWeight: 700,
    color: '#131d32',
    margin: 0,
  },
  patientEmail: {
    fontSize: 11,
    color: '#94a3b8',
    margin: '4px 0 0',
  },
  cycleBadge: {
    padding: '6px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
  },
  regular: {
    color: '#15803d',
    backgroundColor: '#dcfce7',
  },
  irregular: {
    color: '#b45309',
    backgroundColor: '#fef3c7',
  },
  statusBadge: {
    padding: '6px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
  },
  active: {
    color: '#15803d',
    backgroundColor: '#dcfce7',
  },
  inactive: {
    color: '#64748b',
    backgroundColor: '#f1f5f9',
  },
  detailButton: {
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    border: 'none',
    padding: '8px 13px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    padding: 35,
    color: '#94a3b8',
    fontSize: 13,
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(19,29,50,0.55)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    zIndex: 1000,
  },
  modal: {
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: 480,
    borderRadius: 16,
    padding: 25,
    boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 19,
    color: '#131d32',
    margin: 0,
  },
  closeButton: {
    border: 'none',
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    borderRadius: 8,
    width: 32,
    height: 32,
    cursor: 'pointer',
  },
  profile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 24,
  },
  largeAvatar: {
    width: 65,
    height: 65,
    borderRadius: '50%',
    backgroundColor: '#ffe0e9',
    color: '#dc2e68',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 25,
    fontWeight: 800,
  },
  profileName: {
    color: '#131d32',
    fontSize: 17,
    margin: '12px 0 8px',
  },
  profileStatus: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    borderRadius: 20,
    padding: '5px 12px',
    fontSize: 11,
    fontWeight: 700,
  },
  detailList: {
    borderTop: '1px solid #f1f5f9',
  },
  detailItem: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 15,
    padding: '13px 0',
    borderBottom: '1px solid #f1f5f9',
  },
  detailLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  detailValue: {
    fontSize: 12,
    color: '#334155',
    fontWeight: 600,
    textAlign: 'right',
  },
  closeModalButton: {
    width: '100%',
    padding: 12,
    marginTop: 22,
    border: 'none',
    borderRadius: 9,
    backgroundColor: '#dc2e68',
    color: '#ffffff',
    fontWeight: 700,
    cursor: 'pointer',
  },
};
