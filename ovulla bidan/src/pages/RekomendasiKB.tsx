
import React, { useState } from 'react';
import {
  ACTIVE_BIDAN_ID,
  ALAT_KB_DATA,
  REKOMENDASI_KB_DATA,
  USERS_DATA,
} from '../data/mockData';
import type {
  RekomendasiKBRecord,
  StatusRekomendasiKB,
} from '../types/ovulla';

const patientOptions = USERS_DATA.map((u) => u.nama);
const methodOptions = ALAT_KB_DATA;

export default function RekomendasiKB() {
  const [recommendations, setRecommendations] = useState<RekomendasiKBRecord[]>(
    REKOMENDASI_KB_DATA
  );
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<{
    pasien_nama: string;
    metode_kb: string;
    deskripsi: string;
    catatan_bidan: string;
    status: StatusRekomendasiKB;
  }>({
    pasien_nama: '',
    metode_kb: '',
    deskripsi: '',
    catatan_bidan: '',
    status: 'Diberikan',
  });

  const filteredRecommendations = recommendations.filter((item) => {
    const matchesSearch =
      `${item.pasien_nama} ${item.metode_kb}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      filterCategory === 'Semua' || item.kategori === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectedMethod = methodOptions.find(
      (item) => item.nama === formData.metode_kb
    );
    const selectedUser = USERS_DATA.find(
      (user) => user.nama === formData.pasien_nama
    );

    if (!selectedMethod) return;

    const now = new Date();
    const todayIso = now.toISOString().slice(0, 10);
    const todayLabel = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    if (editingId !== null) {
      setRecommendations((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...formData,
                user_id: selectedUser?.id ?? item.user_id,
                alat_kb_id: selectedMethod.id,
                kategori: selectedMethod.kategori,
                tanggal_iso: todayIso,
                tanggal_label: todayLabel,
              }
            : item
        )
      );
    } else {
      setRecommendations((prev) => [
        {
          id: `rkb-${Date.now()}`,
          user_id: selectedUser?.id ?? '',
          bidan_id: ACTIVE_BIDAN_ID,
          alat_kb_id: selectedMethod.id,
          ...formData,
          kategori: selectedMethod.kategori,
          tanggal_iso: todayIso,
          tanggal_label: todayLabel,
        },
        ...prev,
      ]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      pasien_nama: '',
      metode_kb: '',
      deskripsi: '',
      catatan_bidan: '',
      status: 'Diberikan',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item: RekomendasiKBRecord) => {
    setFormData({
      pasien_nama: item.pasien_nama,
      metode_kb: item.metode_kb,
      deskripsi: item.deskripsi,
      catatan_bidan: item.catatan_bidan,
      status: item.status,
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Yakin ingin menghapus rekomendasi ini?')) {
      setRecommendations((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Rekomendasi KB</h1>
          <p style={styles.subtitle}>
            Kelola rekomendasi metode kontrasepsi untuk pasien Anda.
          </p>
        </div>

        <button
          style={styles.addButton}
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Tambah Rekomendasi
        </button>
      </div>

      {/* Summary */}
      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Total Rekomendasi</span>
          <h2 style={styles.summaryValue}>{recommendations.length}</h2>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Metode Hormonal</span>
          <h2 style={styles.summaryValue}>
            {recommendations.filter((item) => item.kategori === 'Hormonal').length}
          </h2>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Metode Non-Hormonal</span>
          <h2 style={styles.summaryValue}>
            {recommendations.filter((item) => item.kategori === 'Non-Hormonal').length}
          </h2>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Menunggu</span>
          <h2 style={styles.summaryValue}>
            {recommendations.filter((item) => item.status === 'Menunggu').length}
          </h2>
        </div>
      </div>

      {/* Recommendation List */}
      <div style={styles.contentCard}>
        <div style={styles.contentHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Daftar Rekomendasi</h2>
            <p style={styles.sectionSubtitle}>
              Rekomendasi kontrasepsi yang telah diberikan kepada pasien.
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div style={styles.filterContainer}>
          <div style={styles.searchBox}>
            <span>🔍</span>
            <input
              type="text"
              placeholder="Cari nama pasien atau metode KB..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={styles.select}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Hormonal">Hormonal</option>
            <option value="Non-Hormonal">Non-Hormonal</option>
            <option value="Barier">Barier</option>
            <option value="Permanen">Permanen</option>
          </select>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Pasien</th>
                <th style={styles.th}>Metode KB</th>
                <th style={styles.th}>Kategori</th>
                <th style={styles.th}>Tanggal</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecommendations.length > 0 ? (
                filteredRecommendations.map((item) => (
                  <tr key={item.id}>
                    <td style={styles.td}>
                      <div style={styles.patientInfo}>
                        <div style={styles.avatar}>
                          {item.pasien_nama.charAt(0)}
                        </div>
                        <span style={styles.patientName}>
                          {item.pasien_nama}
                        </span>
                      </div>
                    </td>

                    <td style={styles.td}>
                      <strong style={styles.methodName}>{item.metode_kb}</strong>
                    </td>

                    <td style={styles.td}>
                      <span style={styles.categoryBadge}>
                        {item.kategori}
                      </span>
                    </td>

                    <td style={styles.td}>{item.tanggal_label}</td>

                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.statusBadge,
                          ...(item.status === 'Diberikan'
                            ? styles.statusDone
                            : styles.statusPending),
                        }}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td style={styles.td}>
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
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={styles.empty}>
                    Rekomendasi tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div style={styles.overlay} onClick={resetForm}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={styles.modalTitle}>
                  {editingId !== null
                    ? 'Edit Rekomendasi KB'
                    : 'Tambah Rekomendasi KB'}
                </h2>
                <p style={styles.modalSubtitle}>
                  Isi informasi rekomendasi kontrasepsi untuk pasien.
                </p>
              </div>

              <button onClick={resetForm} style={styles.closeButton}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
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
                <label style={styles.label}>Metode Kontrasepsi</label>
                <select
                  required
                  value={formData.metode_kb}
                  onChange={(e) =>
                    setFormData({ ...formData, metode_kb: e.target.value })
                  }
                  style={styles.input}
                >
                  <option value="">Pilih metode KB</option>
                  {methodOptions.map((method) => (
                    <option key={method.id} value={method.nama}>
                      {method.nama} ({method.kategori})
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Penjelasan Metode</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Jelaskan informasi mengenai metode KB..."
                  value={formData.deskripsi}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      deskripsi: e.target.value,
                    })
                  }
                  style={styles.textarea}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Catatan Bidan</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tambahkan catatan atau saran untuk pasien..."
                  value={formData.catatan_bidan}
                  onChange={(e) =>
                    setFormData({ ...formData, catatan_bidan: e.target.value })
                  }
                  style={styles.textarea}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as StatusRekomendasiKB,
                    })
                  }
                  style={styles.input}
                >
                  <option value="Diberikan">Diberikan</option>
                  <option value="Menunggu">Menunggu</option>
                </select>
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
                  {editingId !== null ? 'Simpan Perubahan' : 'Simpan Rekomendasi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Medical Notice */}
      <div style={styles.notice}>
        <span style={{ fontSize: 22 }}>ℹ️</span>
        <p style={styles.noticeText}>
          Rekomendasi metode kontrasepsi harus mempertimbangkan kondisi
          kesehatan, kebutuhan, dan preferensi pasien. Pemilihan metode
          dilakukan melalui konsultasi dan pemeriksaan oleh tenaga kesehatan
          sesuai pedoman yang berlaku.
        </p>
      </div>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 16,
    marginBottom: 25,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    padding: '20px 22px',
    borderRadius: 13,
    border: '1px solid #fce7ed',
    boxShadow: '0 3px 12px rgba(19,29,50,0.04)',
  },
  summaryLabel: { color: '#64748b', fontSize: 12 },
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
    marginBottom: 22,
  },
  contentHeader: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 17,
    color: '#131d32',
    fontWeight: 750,
    margin: 0,
  },
  sectionSubtitle: { color: '#94a3b8', fontSize: 12, marginTop: 7 },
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
  },
  select: {
    border: '1px solid #e2e8f0',
    borderRadius: 9,
    padding: '10px 13px',
    color: '#475569',
    fontSize: 13,
    backgroundColor: '#ffffff',
    outline: 'none',
  },
  tableWrapper: { width: '100%', overflowX: 'auto' },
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
  patientInfo: { display: 'flex', alignItems: 'center', gap: 10 },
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
  },
  patientName: { fontWeight: 650, color: '#131d32' },
  methodName: { color: '#131d32' },
  categoryBadge: {
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    padding: '6px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  },
  statusBadge: {
    padding: '6px 10px',
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700,
  },
  statusDone: { color: '#15803d', backgroundColor: '#dcfce7' },
  statusPending: { color: '#b45309', backgroundColor: '#fef3c7' },
  actionButtons: { display: 'flex', gap: 7 },
  editButton: {
    border: 'none',
    backgroundColor: '#fff0f4',
    color: '#dc2e68',
    borderRadius: 7,
    padding: '7px 10px',
    fontSize: 11,
    fontWeight: 700,
    cursor: 'pointer',
  },
  deleteButton: {
    border: 'none',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    borderRadius: 7,
    padding: '7px 10px',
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
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginBottom: 17,
  },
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
  notice: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: '#fff0f4',
    border: '1px solid #fbd5e1',
    borderRadius: 12,
    padding: 18,
  },
  noticeText: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 1.7,
    margin: 0,
  },
};
