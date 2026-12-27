import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { MODE_LABELS } from '../../types/ovulla';
import type { ArtikelRecord, ModeKode } from '../../types/ovulla';
import { formatIsoToLabel, toIsoDate } from '../../utils/cycleHelpers';

export default function Artikel() {
  const { artikel, saveArtikel, deleteArtikel } = useOvullaStore();
  const [filterMode, setFilterMode] = useState<'semua' | ModeKode>('semua');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    mode_kode: ModeKode;
    kategori: string;
    judul: string;
    konten: string;
  }>({
    mode_kode: 'menstruasi',
    kategori: 'Siklus',
    judul: '',
    konten: '',
  });

  const filtered =
    filterMode === 'semua'
      ? artikel
      : artikel.filter((a) => a.mode_kode === filterMode);

  const openCreate = () => {
    setEditingId(null);
    setForm({ mode_kode: 'menstruasi', kategori: 'Siklus', judul: '', konten: '' });
    setShowForm(true);
  };

  const openEdit = (item: ArtikelRecord) => {
    setEditingId(item.id);
    setForm({
      mode_kode: item.mode_kode,
      kategori: item.kategori,
      judul: item.judul,
      konten: item.konten,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.konten.trim()) return;
    const todayIso = toIsoDate(new Date());
    saveArtikel(
      {
        mode_kode: form.mode_kode,
        kategori: form.kategori.trim() || 'Edukasi',
        judul: form.judul.trim(),
        konten: form.konten.trim(),
        tanggal_iso: todayIso,
        tanggal_label: formatIsoToLabel(todayIso),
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
          <h1 style={styles.title}>Artikel &amp; Wawasan</h1>
          <p style={styles.subtitle}>
            Kelola konten edukasi "Wawasan untuk Anda" di setiap mode APK Ovulla.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>
          + Tambah Artikel
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {(['semua', 'menstruasi', 'promil', 'kontrasepsi'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setFilterMode(m)}
            style={{
              ...styles.filterBtn,
              ...(filterMode === m ? styles.filterBtnActive : {}),
            }}
          >
            {m === 'semua' ? 'Semua Mode' : MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 12px', color: '#011837' }}>
            {editingId ? 'Edit Artikel' : 'Tambah Artikel Baru'}
          </h3>
          <div style={styles.row}>
            <select
              value={form.mode_kode}
              onChange={(e) => setForm({ ...form, mode_kode: e.target.value as ModeKode })}
              style={styles.input}
            >
              <option value="menstruasi">Mode Menstruasi</option>
              <option value="promil">Mode Promil</option>
              <option value="kontrasepsi">Mode Kontrasepsi</option>
            </select>
            <input
              required
              placeholder="Kategori (mis: Siklus, Ovulasi, Hormon)"
              value={form.kategori}
              onChange={(e) => setForm({ ...form, kategori: e.target.value })}
              style={styles.input}
            />
          </div>
          <input
            required
            placeholder="Judul artikel"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            style={styles.input}
          />
          <textarea
            required
            rows={4}
            placeholder="Isi artikel edukasi..."
            value={form.konten}
            onChange={(e) => setForm({ ...form, konten: e.target.value })}
            style={{ ...styles.input, resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" style={styles.btnEdit} onClick={() => setShowForm(false)}>
              Batal
            </button>
            <button type="submit" style={styles.primaryBtn}>
              {editingId ? 'Simpan Perubahan' : 'Simpan Artikel'}
            </button>
          </div>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Judul Artikel</th>
              <th style={styles.th}>Mode APK</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Tanggal</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={item.id} style={{ borderBottom: i === filtered.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, maxWidth: 380 }}>
                  <div style={{ fontWeight: 700, color: '#011837' }}>{item.judul}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{item.konten}</div>
                </td>
                <td style={styles.td}>
                  <span style={styles.badge}>{MODE_LABELS[item.mode_kode]}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{item.kategori}</td>
                <td style={{ ...styles.td, color: '#64748b', whiteSpace: 'nowrap' }}>{item.tanggal_label}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnEdit} onClick={() => openEdit(item)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus artikel "${item.judul}"?`)) {
                          deleteArtikel(item.id);
                        }
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} style={{ ...styles.td, textAlign: 'center', color: '#94a3b8', padding: 30 }}>
                  Belum ada artikel untuk mode ini.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, flexWrap: 'wrap', gap: 16 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  filterBtn: { padding: '8px 14px', borderRadius: 99, border: '1px solid #d7e0eb', backgroundColor: '#fff', color: '#475569', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' },
  filterBtnActive: { backgroundColor: '#011837', color: '#fff', borderColor: '#011837' },
  formCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 740 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 20px', fontSize: 13, fontWeight: 600 },
  td: { padding: '15px 20px', fontSize: 13, verticalAlign: 'top' },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' },
  btnEdit: { padding: '7px 12px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 12px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
