import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { BidanRecord, StatusBidan } from '../../types/ovulla';

export default function BidanMitra() {
  const { bidans, saveBidan, toggleBidanStatus, rejectBidan } = useOvullaStore();
  const [filter, setFilter] = useState<'Semua' | StatusBidan>('Semua');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    nama: string;
    email: string;
    no_str: string;
    lokasi_praktik: string;
    status: StatusBidan;
  }>({
    nama: '',
    email: '',
    no_str: '',
    lokasi_praktik: '',
    status: 'Terverifikasi',
  });

  const pendingCount = bidans.filter((b) => b.status === 'Menunggu').length;
  const verifiedCount = bidans.filter((b) => b.status === 'Terverifikasi').length;
  const filtered = filter === 'Semua' ? bidans : bidans.filter((b) => b.status === filter);

  const openCreate = () => {
    setEditingId(null);
    setForm({ nama: '', email: '', no_str: '', lokasi_praktik: '', status: 'Terverifikasi' });
    setShowForm(true);
  };

  const openEdit = (b: BidanRecord) => {
    setEditingId(b.id);
    setForm({
      nama: b.nama,
      email: b.email,
      no_str: b.no_str,
      lokasi_praktik: b.lokasi_praktik,
      status: b.status,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.email.trim()) return;
    saveBidan(
      {
        nama: form.nama.trim(),
        email: form.email.trim(),
        no_str: form.no_str.trim(),
        lokasi_praktik: form.lokasi_praktik.trim(),
        status: form.status,
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div style={{ maxWidth: 1080 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Bidan Mitra</h1>
          <p style={styles.subtitle}>
            Tambah, edit, ACC / verifikasi, nonaktifkan, atau hapus akun bidan mitra.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={styles.pillVerified}>{verifiedCount} Terverifikasi</span>
          <span style={styles.pillPending}>{pendingCount} Menunggu ACC</span>
          <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Bidan</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['Semua', 'Terverifikasi', 'Menunggu'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{ ...styles.filterBtn, ...(filter === s ? styles.filterActive : {}) }}
          >
            {s === 'Menunggu' ? 'Menunggu ACC' : s}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 8px', color: '#011837' }}>
            {editingId ? 'Edit Bidan Mitra' : 'Tambah Bidan Mitra'}
          </h3>
          <div style={styles.grid}>
            <input required placeholder="Nama & gelar" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} style={styles.input} />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={styles.input} />
            <input required placeholder="No. STR" value={form.no_str} onChange={(e) => setForm({ ...form, no_str: e.target.value })} style={styles.input} />
            <input required placeholder="Lokasi praktik" value={form.lokasi_praktik} onChange={(e) => setForm({ ...form, lokasi_praktik: e.target.value })} style={styles.input} />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as StatusBidan })} style={styles.input}>
              <option value="Terverifikasi">Terverifikasi</option>
              <option value="Menunggu">Menunggu ACC</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" style={styles.btnCopot} onClick={() => setShowForm(false)}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Simpan'}</button>
          </div>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Bidan</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>No. STR</th>
              <th style={styles.th}>Lokasi Praktik</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b, i) => (
              <tr key={b.id} style={{ borderBottom: i === filtered.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#011837' }}>{b.nama}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{b.email}</td>
                <td style={{ ...styles.td, color: '#475569', whiteSpace: 'nowrap' }}>{b.no_str}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{b.lokasi_praktik}</td>
                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.badge,
                      backgroundColor: b.status === 'Terverifikasi' ? '#dcfce7' : '#fef3c7',
                      color: b.status === 'Terverifikasi' ? '#15803d' : '#b45309',
                    }}
                  >
                    {b.status === 'Terverifikasi' ? 'Terverifikasi' : 'Menunggu ACC'}
                  </span>
                </td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      onClick={() => toggleBidanStatus(b.id)}
                      style={b.status === 'Terverifikasi' ? styles.btnCopot : styles.btnPasang}
                    >
                      {b.status === 'Terverifikasi' ? 'Nonaktifkan' : 'ACC'}
                    </button>
                    <button onClick={() => openEdit(b)} style={styles.btnCopot}>Edit</button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Hapus bidan ${b.nama}?`)) {
                          rejectBidan(b.id);
                        }
                      }}
                      style={styles.btnTolak}
                    >
                      Hapus
                    </button>
                  </div>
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 18 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  pillVerified: { padding: '7px 14px', borderRadius: 99, backgroundColor: '#dcfce7', color: '#15803d', fontSize: 12, fontWeight: 700 },
  pillPending: { padding: '7px 14px', borderRadius: 99, backgroundColor: '#fef3c7', color: '#b45309', fontSize: 12, fontWeight: 700 },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  filterBtn: { padding: '7px 14px', borderRadius: 99, border: '1px solid #d7e0eb', backgroundColor: '#fff', color: '#475569', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' },
  filterActive: { backgroundColor: '#011837', color: '#fff', borderColor: '#011837' },
  formCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 860 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 18px', fontSize: 13, fontWeight: 600 },
  td: { padding: '15px 18px', fontSize: 13 },
  badge: { padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' },
  btnPasang: { padding: '7px 12px', borderRadius: 8, border: 'none', backgroundColor: '#dc2e68', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  btnCopot: { padding: '7px 12px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnTolak: { padding: '7px 12px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
