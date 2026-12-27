import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { KonsultasiRecord, StatusKonsultasi } from '../../types/ovulla';
import { formatIsoToLabel, toIsoDate } from '../../utils/cycleHelpers';

export default function RiwayatKonsultasi() {
  const { users, konsultasi, session, saveKonsultasi, deleteKonsultasi } = useOvullaStore();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selected, setSelected] = useState<KonsultasiRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    user_id: string;
    tanggal_iso: string;
    waktu: string;
    topik: string;
    status: StatusKonsultasi;
    catatan: string;
  }>({
    user_id: '',
    tanggal_iso: toIsoDate(new Date()),
    waktu: '09.00',
    topik: '',
    status: 'Menunggu',
    catatan: '',
  });

  const filtered = konsultasi.filter((item) => {
    const matchSearch =
      item.pasien_nama.toLowerCase().includes(search.toLowerCase()) ||
      item.topik.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'Semua' || item.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({
      user_id: '',
      tanggal_iso: toIsoDate(new Date()),
      waktu: '09.00',
      topik: '',
      status: 'Menunggu',
      catatan: '',
    });
    setShowForm(true);
  };

  const openEdit = (k: KonsultasiRecord) => {
    setEditingId(k.id);
    setForm({
      user_id: k.user_id,
      tanggal_iso: k.tanggal_iso,
      waktu: k.waktu,
      topik: k.topik,
      status: k.status,
      catatan: k.catatan,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find((u) => u.id === form.user_id);
    if (!user || !form.topik.trim()) return;
    saveKonsultasi(
      {
        user_id: user.id,
        pasien_nama: user.nama,
        bidan_id: session?.bidanId ?? 'bdn-001',
        nama_bidan: session?.nama ?? 'Bidan Mitra',
        tanggal_iso: form.tanggal_iso,
        tanggal_label: formatIsoToLabel(form.tanggal_iso),
        waktu: form.waktu,
        topik: form.topik.trim(),
        status: form.status,
        catatan: form.catatan.trim(),
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  const getStatusStyle = (status: string): React.CSSProperties => ({
    backgroundColor: status === 'Selesai' ? '#dcfce7' : status === 'Menunggu' ? '#fef3c7' : '#fee2e2',
    color: status === 'Selesai' ? '#15803d' : status === 'Menunggu' ? '#b45309' : '#b91c1c',
    padding: '5px 11px',
    borderRadius: 99,
    fontSize: 11.5,
    fontWeight: 700,
    whiteSpace: 'nowrap',
  });

  return (
    <div style={{ width: '100%', maxWidth: 1080 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Riwayat Konsultasi</h1>
          <p style={styles.subtitle}>Tambah, ubah status, lihat detail, atau hapus sesi konsultasi pasien.</p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Konsultasi</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <div style={styles.grid}>
            <select required value={form.user_id} onChange={(e) => setForm({ ...form, user_id: e.target.value })} style={styles.input}>
              <option value="">Pilih pasien</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.nama}</option>
              ))}
            </select>
            <input type="date" required value={form.tanggal_iso} onChange={(e) => setForm({ ...form, tanggal_iso: e.target.value })} style={styles.input} />
            <input placeholder="Waktu (mis: 09.00)" value={form.waktu} onChange={(e) => setForm({ ...form, waktu: e.target.value })} style={styles.input} />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as StatusKonsultasi })} style={styles.input}>
              <option value="Menunggu">Menunggu</option>
              <option value="Selesai">Selesai</option>
              <option value="Dibatalkan">Dibatalkan</option>
            </select>
          </div>
          <input required placeholder="Topik konsultasi" value={form.topik} onChange={(e) => setForm({ ...form, topik: e.target.value })} style={{ ...styles.input, marginTop: 10 }} />
          <textarea rows={3} placeholder="Ringkasan catatan konsultasi..." value={form.catatan} onChange={(e) => setForm({ ...form, catatan: e.target.value })} style={{ ...styles.input, marginTop: 10, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 10 }}>
            <button type="button" style={styles.btnSecondary} onClick={() => setShowForm(false)}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Simpan'}</button>
          </div>
        </form>
      )}

      <div style={styles.contentCard}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <input placeholder="Cari pasien atau topik..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...styles.input, flex: 1, minWidth: 220 }} />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ ...styles.input, width: 180 }}>
            <option value="Semua">Semua Status</option>
            <option value="Selesai">Selesai</option>
            <option value="Menunggu">Menunggu</option>
            <option value="Dibatalkan">Dibatalkan</option>
          </select>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Pasien</th>
                <th style={styles.th}>Tanggal &amp; Waktu</th>
                <th style={styles.th}>Topik</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td style={{ ...styles.td, fontWeight: 700, color: '#011837' }}>{item.pasien_nama}</td>
                  <td style={{ ...styles.td, whiteSpace: 'nowrap' }}>{item.tanggal_label} · {item.waktu}</td>
                  <td style={styles.td}>{item.topik}</td>
                  <td style={styles.td}><span style={getStatusStyle(item.status)}>{item.status}</span></td>
                  <td style={styles.td}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSecondary} onClick={() => setSelected(item)}>Detail</button>
                      <button style={styles.btnSecondary} onClick={() => openEdit(item)}>Edit</button>
                      <button
                        style={styles.btnDelete}
                        onClick={() => {
                          if (window.confirm(`Hapus konsultasi "${item.topik}"?`)) deleteKonsultasi(item.id);
                        }}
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

      {selected && (
        <div style={styles.overlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 8px', color: '#011837' }}>Detail Konsultasi</h3>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748b' }}>
              {selected.pasien_nama} · {selected.tanggal_label} {selected.waktu}
            </p>
            <div style={{ marginBottom: 10 }}>
              <span style={getStatusStyle(selected.status)}>{selected.status}</span>
            </div>
            <div style={{ fontWeight: 700, color: '#011837', marginBottom: 8 }}>{selected.topik}</div>
            <div style={{ padding: 14, borderRadius: 12, backgroundColor: '#fff5f8', fontSize: 13.5, lineHeight: 1.65, color: '#334155' }}>
              {selected.catatan || 'Belum ada catatan konsultasi.'}
            </div>
            <button style={{ ...styles.primaryBtn, width: '100%', marginTop: 16 }} onClick={() => setSelected(null)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 800, color: '#011837', margin: 0 },
  subtitle: { fontSize: 13.5, color: '#64748b', marginTop: 6 },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13 },
  contentCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9' },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 740 },
  th: { padding: '13px 12px', backgroundColor: '#fff7f9', color: '#64748b', fontSize: 12, fontWeight: 700, borderBottom: '1px solid #f0e4e9' },
  td: { padding: '14px 12px', fontSize: 13, color: '#475569', borderBottom: '1px solid #f1f5f9' },
  btnSecondary: { backgroundColor: '#fff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '7px 11px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '7px 11px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(1,24,55,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 18, zIndex: 1000 },
  modal: { backgroundColor: '#fff', width: '100%', maxWidth: 480, borderRadius: 18, padding: 24 },
};
