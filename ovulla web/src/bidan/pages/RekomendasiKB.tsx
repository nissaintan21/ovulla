import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { RekomendasiKBRecord, StatusRekomendasiKB } from '../../types/ovulla';
import {
  computeNextKbSchedule,
  formatIntervalLabel,
  formatIsoToLabel,
  toIsoDate,
} from '../../utils/cycleHelpers';

export default function RekomendasiKB() {
  const {
    users,
    alatKb: methodOptions,
    rekomendasiKb: recommendations,
    session,
    saveRekomendasiKb,
    deleteRekomendasiKb,
  } = useOvullaStore();

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<{
    user_id: string;
    alat_kb_id: string;
    tanggal_mulai: string;
    interval_hari: number;
    jam_pengingat: string;
    deskripsi: string;
    catatan_bidan: string;
    status: StatusRekomendasiKB;
  }>({
    user_id: '',
    alat_kb_id: '',
    tanggal_mulai: toIsoDate(new Date()),
    interval_hari: 1,
    jam_pengingat: '20:00',
    deskripsi: '',
    catatan_bidan: '',
    status: 'Aktif',
  });

  const filtered = recommendations.filter((item) => {
    const matchSearch = `${item.pasien_nama} ${item.metode_kb}`.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCategory === 'Semua' || item.kategori === filterCategory;
    return matchSearch && matchCat;
  });

  const resetForm = () => {
    setFormData({
      user_id: '',
      alat_kb_id: '',
      tanggal_mulai: toIsoDate(new Date()),
      interval_hari: 1,
      jam_pengingat: '20:00',
      deskripsi: '',
      catatan_bidan: '',
      status: 'Aktif',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item: RekomendasiKBRecord) => {
    setFormData({
      user_id: item.user_id,
      alat_kb_id: item.alat_kb_id,
      tanggal_mulai: item.tanggal_mulai,
      interval_hari: item.interval_hari,
      jam_pengingat: item.jam_pengingat || '20:00',
      deskripsi: item.deskripsi,
      catatan_bidan: item.catatan_bidan,
      status: item.status,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find((u) => u.id === formData.user_id);
    const alat = methodOptions.find((m) => m.id === formData.alat_kb_id);
    if (!user || !alat) return;

    const todayIso = toIsoDate(new Date());
    saveRekomendasiKb(
      {
        user_id: user.id,
        pasien_nama: user.nama,
        bidan_id: session?.bidanId ?? 'bdn-001',
        alat_kb_id: alat.id,
        metode_kb: alat.nama,
        kategori: alat.kategori,
        tanggal_mulai: formData.tanggal_mulai,
        interval_hari: Number(formData.interval_hari) || 0,
        jam_pengingat: formData.jam_pengingat || '20:00',
        deskripsi: formData.deskripsi.trim() || alat.deskripsi,
        catatan_bidan: formData.catatan_bidan.trim(),
        tanggal_iso: todayIso,
        tanggal_label: formatIsoToLabel(todayIso),
        status: formData.status,
      },
      editingId
    );
    resetForm();
  };

  return (
    <div style={{ width: '100%', maxWidth: 1120 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Rekomendasi &amp; Jadwal KB</h1>
          <p style={styles.subtitle}>
            Kelola metode, periode/interval hari, tanggal mulai, dan pengingat KB pasien. Status <b>Aktif</b> otomatis disinkronkan ke profil KB pasien.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={() => { resetForm(); setShowForm(true); }}>
          + Tambah Rekomendasi KB
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 10px', color: '#011837' }}>
            {editingId ? 'Edit Rekomendasi KB' : 'Tambah Rekomendasi & Jadwal KB'}
          </h3>
          <div style={styles.grid}>
            <select required value={formData.user_id} onChange={(e) => setFormData({ ...formData, user_id: e.target.value })} style={styles.input}>
              <option value="">Pilih pasien</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.nama}</option>
              ))}
            </select>
            <select
              required
              value={formData.alat_kb_id}
              onChange={(e) => {
                const alat = methodOptions.find((m) => m.id === e.target.value);
                setFormData({
                  ...formData,
                  alat_kb_id: e.target.value,
                  interval_hari: alat?.interval_hari ?? formData.interval_hari,
                  deskripsi: formData.deskripsi || alat?.deskripsi || '',
                });
              }}
              style={styles.input}
            >
              <option value="">Pilih metode KB (dari Admin)</option>
              {methodOptions.map((m) => (
                <option key={m.id} value={m.id}>{m.nama} ({m.kategori})</option>
              ))}
            </select>
            <input type="date" required value={formData.tanggal_mulai} onChange={(e) => setFormData({ ...formData, tanggal_mulai: e.target.value })} style={styles.input} title="Tanggal Mulai KB" />
            <input type="number" min={0} required placeholder="Periode/interval (hari)" value={formData.interval_hari} onChange={(e) => setFormData({ ...formData, interval_hari: Number(e.target.value) })} style={styles.input} />
            <input type="time" value={formData.jam_pengingat} onChange={(e) => setFormData({ ...formData, jam_pengingat: e.target.value })} style={styles.input} title="Jam Pengingat" />
            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as StatusRekomendasiKB })} style={styles.input}>
              <option value="Aktif">Aktif (sinkron ke pasien)</option>
              <option value="Diberikan">Diberikan</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
          <input placeholder="Penjelasan metode" value={formData.deskripsi} onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })} style={{ ...styles.input, marginTop: 10 }} />
          <textarea required rows={3} placeholder="Catatan bidan (aturan pakai, jadwal kontrol, peringatan efek samping...)" value={formData.catatan_bidan} onChange={(e) => setFormData({ ...formData, catatan_bidan: e.target.value })} style={{ ...styles.input, marginTop: 10, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 10 }}>
            <button type="button" style={styles.btnSecondary} onClick={resetForm}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Simpan'}</button>
          </div>
        </form>
      )}

      <div style={styles.contentCard}>
        <div style={styles.filterContainer}>
          <input placeholder="Cari pasien atau metode KB..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ ...styles.input, flex: 1, minWidth: 220 }} />
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} style={{ ...styles.input, width: 190 }}>
            <option value="Semua">Semua Kategori</option>
            <option value="Hormonal">Hormonal</option>
            <option value="Non-Hormonal">Non-Hormonal</option>
            <option value="Barier">Barier</option>
            <option value="Permanen">Permanen</option>
          </select>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Pasien</th>
                <th style={styles.th}>Metode KB</th>
                <th style={styles.th}>Periode / Interval</th>
                <th style={styles.th}>Jadwal Berikutnya</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const next = computeNextKbSchedule(item);
                return (
                  <tr key={item.id}>
                    <td style={{ ...styles.td, fontWeight: 700, color: '#011837' }}>{item.pasien_nama}</td>
                    <td style={styles.td}>
                      <div style={{ fontWeight: 700, color: '#011837' }}>{item.metode_kb}</div>
                      <span style={styles.badgePink}>{item.kategori}</span>
                    </td>
                    <td style={styles.td}>
                      <div style={{ fontWeight: 600, color: '#011837' }}>{formatIntervalLabel(item.interval_hari)}</div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>Mulai: {item.tanggal_mulai} · {item.jam_pengingat} WIB</div>
                    </td>
                    <td style={styles.td}>
                      <div style={{ fontWeight: 700, color: '#dc2e68' }}>{next.nextDateLabel}</div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>{next.statusText}</div>
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badgePink,
                        backgroundColor: item.status === 'Aktif' || item.status === 'Diberikan' ? '#dcfce7' : item.status === 'Menunggu' ? '#fef3c7' : '#f1f5f9',
                        color: item.status === 'Aktif' || item.status === 'Diberikan' ? '#15803d' : item.status === 'Menunggu' ? '#b45309' : '#64748b',
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={styles.btnSecondary} onClick={() => handleEdit(item)}>Edit</button>
                        <button
                          style={styles.btnDelete}
                          onClick={() => {
                            if (window.confirm(`Hapus rekomendasi KB untuk ${item.pasien_nama}?`)) {
                              deleteRekomendasiKb(item.id);
                            }
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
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
  filterContainer: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 820 },
  th: { padding: '13px 12px', backgroundColor: '#fff7f9', color: '#64748b', fontSize: 12, fontWeight: 700, borderBottom: '1px solid #f0e4e9' },
  td: { padding: '14px 12px', fontSize: 12.5, color: '#475569', borderBottom: '1px solid #f1f5f9', verticalAlign: 'middle' },
  badgePink: { display: 'inline-block', padding: '3px 9px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 11, fontWeight: 700, marginTop: 3, whiteSpace: 'nowrap' },
  btnSecondary: { backgroundColor: '#fff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '7px 11px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
