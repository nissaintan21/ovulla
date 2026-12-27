import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { AlatKBRecord, KategoriKB } from '../../types/ovulla';
import { formatIntervalLabel } from '../../utils/cycleHelpers';

export default function AlatKB() {
  const { alatKb, saveAlatKb, deleteAlatKb } = useOvullaStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    nama: string;
    kode: string;
    kategori: KategoriKB;
    efektivitas: string;
    interval_hari: number;
    deskripsi: string;
  }>({
    nama: '',
    kode: '',
    kategori: 'Hormonal',
    efektivitas: '91% - 99%',
    interval_hari: 1,
    deskripsi: '',
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({
      nama: '',
      kode: '',
      kategori: 'Hormonal',
      efektivitas: '91% - 99%',
      interval_hari: 1,
      deskripsi: '',
    });
    setShowForm(true);
  };

  const openEdit = (item: AlatKBRecord) => {
    setEditingId(item.id);
    setForm({
      nama: item.nama,
      kode: item.kode,
      kategori: item.kategori,
      efektivitas: item.efektivitas,
      interval_hari: item.interval_hari,
      deskripsi: item.deskripsi,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim()) return;
    saveAlatKb(
      {
        kode:
          form.kode.trim() ||
          form.nama.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        nama: form.nama.trim(),
        kategori: form.kategori,
        efektivitas: form.efektivitas.trim() || '90% - 99%',
        interval_hari: Number(form.interval_hari) || 0,
        deskripsi: form.deskripsi.trim() || `Informasi metode ${form.nama.trim()}.`,
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Alat (KB)</h1>
          <p style={styles.subtitle}>
            Kelola master metode &amp; periode/interval hari kontrasepsi (sinkron dengan APK &amp; Bidan Mitra).
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>
          + Tambah Alat KB
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 8px', color: '#011837' }}>
            {editingId ? 'Edit Alat KB' : 'Tambah Alat KB'}
          </h3>
          <div style={styles.grid}>
            <input
              required
              placeholder="Nama alat KB"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              style={styles.input}
            />
            <select
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value as KategoriKB })}
              style={styles.input}
            >
              <option value="Hormonal">Hormonal</option>
              <option value="Non-Hormonal">Non-Hormonal</option>
              <option value="Barier">Barier</option>
              <option value="Permanen">Permanen</option>
            </select>
            <input
              placeholder="Efektivitas (mis: 99%)"
              value={form.efektivitas}
              onChange={(e) => setForm({ ...form, efektivitas: e.target.value })}
              style={styles.input}
            />
            <input
              type="number"
              min={0}
              placeholder="Interval hari (mis: 1, 84, 1095)"
              value={form.interval_hari}
              onChange={(e) => setForm({ ...form, interval_hari: Number(e.target.value) })}
              style={styles.input}
            />
          </div>
          <input
            placeholder="Deskripsi singkat metode"
            value={form.deskripsi}
            onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            style={styles.input}
          />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" style={styles.btnEdit} onClick={() => setShowForm(false)}>
              Batal
            </button>
            <button type="submit" style={styles.primaryBtn}>
              {editingId ? 'Simpan Perubahan' : 'Simpan'}
            </button>
          </div>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Alat KB</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Periode / Interval</th>
              <th style={styles.th}>Efektivitas</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {alatKb.map((item, i) => (
              <tr key={item.id} style={{ borderBottom: i === alatKb.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={styles.td}>
                  <div style={{ fontWeight: 700, color: '#011837' }}>{item.nama}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{item.deskripsi}</div>
                </td>
                <td style={styles.td}>
                  <span style={styles.badge}>{item.kategori}</span>
                </td>
                <td style={{ ...styles.td, color: '#011837', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {formatIntervalLabel(item.interval_hari)}
                </td>
                <td style={{ ...styles.td, color: '#475569', whiteSpace: 'nowrap' }}>{item.efektivitas}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnEdit} onClick={() => openEdit(item)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus alat KB "${item.nama}"?`)) {
                          deleteAlatKb(item.id);
                        }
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
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { display: 'flex', flexDirection: 'column', gap: 10, backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 740 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 20px', fontSize: 13, fontWeight: 600 },
  td: { padding: '15px 20px', fontSize: 13 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' },
  btnEdit: { padding: '7px 12px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 12px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
