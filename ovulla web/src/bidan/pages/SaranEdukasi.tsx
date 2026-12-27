
import React, { useState } from 'react';
import {
  ACTIVE_BIDAN_ID,
  EDUKASI_BIDAN_DATA,
  USERS_DATA,
} from '../data/mockData';
import type { EdukasiBidanRecord } from '../types/ovulla';

const patientOptions = USERS_DATA.map((u) => u.nama);

export default function SaranEdukasi() {
  const [educations, setEducations] = useState<EdukasiBidanRecord[]>(
    EDUKASI_BIDAN_DATA
  );
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    judul: '',
    kategori: 'Siklus Menstruasi',
    pasien_nama: '',
    isi: '',
  });

  const filteredEducations = educations.filter((item) =>
    `${item.judul} ${item.pasien_nama} ${item.kategori}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectedUser = USERS_DATA.find(
      (u) => u.nama === formData.pasien_nama
    );
    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const todayLabel = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    if (editingId !== null) {
      setEducations((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...formData,
                user_id: selectedUser?.id ?? item.user_id,
                tanggal_iso: todayIso,
                tanggal_label: todayLabel,
              }
            : item
        )
      );
    } else {
      const newEducation: EdukasiBidanRecord = {
        id: `edu-${Date.now()}`,
        user_id: selectedUser?.id ?? '',
        bidan_id: ACTIVE_BIDAN_ID,
        ...formData,
        tanggal_iso: todayIso,
        tanggal_label: todayLabel,
      };

      setEducations((prev) => [newEducation, ...prev]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      judul: '',
      kategori: 'Siklus Menstruasi',
      pasien_nama: '',
      isi: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item: EdukasiBidanRecord) => {
    setFormData({
      judul: item.judul,
      kategori: item.kategori,
      pasien_nama: item.pasien_nama,
      isi: item.isi,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus edukasi ini?')) {
      setEducations((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Saran & Edukasi</h1>
          <p style={styles.subtitle}>
            Berikan informasi dan edukasi kesehatan reproduksi kepada pasien.
          </p>
        </div>

        <button
          style={styles.addButton}
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Tambah Edukasi
        </button>
      </div>

      {/* Summary */}
      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Total Edukasi</span>
          <h2 style={styles.summaryValue}>{educations.length}</h2>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Kategori Edukasi</span>
          <h2 style={styles.summaryValue}>4</h2>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Pasien Teredukasi</span>
          <h2 style={styles.summaryValue}>
            {new Set(educations.map((item) => item.pasien_nama)).size}
          </h2>
        </div>
      </div>

      {/* Education List */}
      <div style={styles.contentCard}>
        <div style={styles.contentHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Daftar Edukasi</h2>
            <p style={styles.sectionSubtitle}>
              Daftar saran dan edukasi yang telah diberikan kepada pasien.
            </p>
          </div>
        </div>

        <div style={styles.searchBox}>
          <span>🔍</span>
          <input
            type="text"
            placeholder="Cari judul, kategori, atau nama pasien..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.educationList}>
          {filteredEducations.length > 0 ? (
            filteredEducations.map((item) => (
              <div key={item.id} style={styles.educationItem}>
                <div style={styles.educationIcon}>📚</div>

                <div style={styles.educationContent}>
                  <div style={styles.educationTop}>
                    <span style={styles.categoryBadge}>{item.kategori}</span>
                    <span style={styles.date}>{item.tanggal_label}</span>
                  </div>

                  <h3 style={styles.educationTitle}>{item.judul}</h3>

                  <p style={styles.educationDescription}>
                    {item.isi}
                  </p>

                  <p style={styles.patient}>
                    👤 Pasien: <strong>{item.pasien_nama}</strong>
                  </p>
                </div>

                <div style={styles.actionButtons}>
                  <button
                    onClick={() => handleEdit(item)}
                    style={styles.editButton}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.deleteButton}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={styles.empty}>
              Belum ada edukasi yang sesuai dengan pencarian.
            </div>
          )}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div style={styles.overlay} onClick={resetForm}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>
                  {editingId !== null ? 'Edit Edukasi' : 'Tambah Edukasi'}
                </h2>
                <p style={styles.modalSubtitle}>
                  Lengkapi informasi edukasi untuk pasien.
                </p>
              </div>

              <button onClick={resetForm} style={styles.closeButton}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Judul Edukasi</label>
                <input
                  required
                  type="text"
                  placeholder="Masukkan judul edukasi"
                  value={formData.judul}
                  onChange={(e) =>
                    setFormData({ ...formData, judul: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Kategori</label>
                <select
                  value={formData.kategori}
                  onChange={(e) =>
                    setFormData({ ...formData, kategori: e.target.value })
                  }
                  style={styles.input}
                >
                  <option>Siklus Menstruasi</option>
                  <option>Kesehatan Reproduksi</option>
                  <option>Masa Subur</option>
                  <option>Perencanaan Kehamilan</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Pilih Pasien</label>
                <select
                  required
                  value={formData.pasien_nama}
                  onChange={(e) =>
                    setFormData({ ...formData, pasien_nama: e.target.value })
                  }
                  style={styles.input}
                >
                  <option value="">Pilih pasien</option>
                  {patientOptions.map((patient) => (
                    <option key={patient} value={patient}>
                      {patient}
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Isi Saran / Edukasi</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tuliskan saran atau edukasi untuk pasien..."
                  value={formData.isi}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isi: e.target.value,
                    })
                  }
                  style={styles.textarea}
                />
              </div>

              <div style={styles.formActions}>
                <button
                  type="button"
                  onClick={resetForm}
                  style={styles.cancelButton}
                >
                  Batal
                </button>
                <button type="submit" style={styles.saveButton}>
                  {editingId !== null ? 'Simpan Perubahan' : 'Simpan Edukasi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { width: '100%' },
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
  subtitle: { fontSize: 14, color: '#7b8494', marginTop: 8 },
  addButton: {
    backgroundColor: '#dc2e68',
    color: '#ffffff',
    border: 'none',
    borderRadius: 9,
    padding: '12px 18px',
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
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
  summaryLabel: { color: '#64748b', fontSize: 13 },
  summaryValue: {
    color: '#131d32',
    fontSize: 28,
    fontWeight: 800,
    margin: '12px 0 0',
  },
  contentCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 14,
    border: '1px solid #fce7ed',
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
  },
  contentHeader: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 17,
    color: '#131d32',
    fontWeight: 750,
    margin: 0,
  },
  sectionSubtitle: { color: '#94a3b8', fontSize: 12, marginTop: 7 },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    border: '1px solid #e2e8f0',
    borderRadius: 9,
    padding: '0 13px',
    marginBottom: 20,
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    padding: '12px 0',
    width: '100%',
    fontSize: 13,
  },
  educationList: { display: 'flex', flexDirection: 'column', gap: 15 },
  educationItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 16,
    padding: 18,
    border: '1px solid #f1f5f9',
    borderRadius: 12,
    flexWrap: 'wrap',
  },
  educationIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#fff0f4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    flexShrink: 0,
  },
  educationContent: { flex: 1, minWidth: 200 },
  educationTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryBadge: {
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    padding: '5px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  },
  date: { color: '#94a3b8', fontSize: 11 },
  educationTitle: {
    color: '#131d32',
    fontSize: 15,
    fontWeight: 750,
    margin: '13px 0 7px',
  },
  educationDescription: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 1.7,
    margin: 0,
  },
  patient: { color: '#64748b', fontSize: 12, marginTop: 12 },
  actionButtons: { display: 'flex', gap: 7 },
  editButton: {
    border: 'none',
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    borderRadius: 7,
    padding: '8px 12px',
    fontSize: 11,
    fontWeight: 700,
    cursor: 'pointer',
  },
  deleteButton: {
    border: 'none',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    borderRadius: 7,
    padding: '8px 12px',
    fontSize: 11,
    fontWeight: 700,
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    color: '#94a3b8',
    padding: 35,
    fontSize: 13,
  },
  overlay: {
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
    maxWidth: 530,
    maxHeight: '90vh',
    overflowY: 'auto',
    borderRadius: 15,
    padding: 25,
    boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
  },
  modalTitle: { color: '#131d32', fontSize: 19, margin: 0 },
  modalSubtitle: { color: '#94a3b8', fontSize: 12, marginTop: 7 },
  closeButton: {
    border: 'none',
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    borderRadius: 8,
    width: 32,
    height: 32,
    cursor: 'pointer',
  },
  formGroup: { display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 17 },
  label: { color: '#334155', fontSize: 12, fontWeight: 700 },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    padding: '11px 12px',
    fontSize: 13,
    outlineColor: '#dc2e68',
    backgroundColor: '#ffffff',
  },
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    border: '1px solid #e2e8f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 13,
    outlineColor: '#dc2e68',
    resize: 'vertical',
    fontFamily: 'inherit',
  },
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 25,
  },
  cancelButton: {
    border: '1px solid #e2e8f0',
    backgroundColor: '#ffffff',
    color: '#64748b',
    padding: '11px 17px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  },
  saveButton: {
    border: 'none',
    backgroundColor: '#dc2e68',
    color: '#ffffff',
    padding: '11px 17px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  },
};
