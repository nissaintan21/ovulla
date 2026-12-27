import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { CeritaRecord } from '../../types/ovulla';
import { formatIsoToLabel, toIsoDate } from '../../utils/cycleHelpers';

export default function Cerita() {
  const { cerita: posts, saveCerita, deleteCerita, deleteCeritaComment } = useOvullaStore();
  const [selected, setSelected] = useState<CeritaRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    penulis: 'Tim Ovulla',
    judul: '',
    kategori: 'Promil',
    konten: '',
    is_anonim: false,
  });

  const activeSelected = selected ? posts.find((p) => p.id === selected.id) ?? null : null;

  const openCreate = () => {
    setEditingId(null);
    setForm({ penulis: 'Tim Ovulla', judul: '', kategori: 'Promil', konten: '', is_anonim: false });
    setShowForm(true);
  };

  const openEdit = (p: CeritaRecord) => {
    setEditingId(p.id);
    setForm({
      penulis: p.penulis,
      judul: p.judul,
      kategori: p.kategori,
      konten: p.konten,
      is_anonim: p.is_anonim,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.konten.trim()) return;
    const existing = editingId ? posts.find((p) => p.id === editingId) : null;
    const todayIso = toIsoDate(new Date());
    saveCerita(
      {
        user_id: existing?.user_id ?? 'admin',
        penulis: form.penulis.trim() || 'Anonim',
        is_anonim: form.is_anonim,
        judul: form.judul.trim(),
        konten: form.konten.trim(),
        kategori: form.kategori,
        waktu_label: existing?.waktu_label ?? 'Baru saja',
        tanggal_iso: existing?.tanggal_iso ?? todayIso,
        tanggal_label: existing?.tanggal_label ?? formatIsoToLabel(todayIso),
        jumlah_suka: existing?.jumlah_suka ?? 0,
        jumlah_simpan: existing?.jumlah_simpan ?? 0,
        comments: existing?.comments ?? [],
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
          <h1 style={styles.title}>Cerita Komunitas</h1>
          <p style={styles.subtitle}>
            Moderasi, tambah, edit, lihat komentar, atau hapus postingan Berbagi Cerita di APK.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Cerita</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <div style={styles.grid}>
            <input required placeholder="Penulis" value={form.penulis} onChange={(e) => setForm({ ...form, penulis: e.target.value })} style={styles.input} />
            <select value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })} style={styles.input}>
              <option>Promil</option>
              <option>Menstruasi</option>
              <option>PCOS</option>
              <option>Kontrasepsi</option>
              <option>Umum</option>
            </select>
          </div>
          <input required placeholder="Judul cerita" value={form.judul} onChange={(e) => setForm({ ...form, judul: e.target.value })} style={styles.input} />
          <textarea required rows={3} placeholder="Isi cerita..." value={form.konten} onChange={(e) => setForm({ ...form, konten: e.target.value })} style={{ ...styles.input, resize: 'vertical' }} />
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#475569' }}>
            <input type="checkbox" checked={form.is_anonim} onChange={(e) => setForm({ ...form, is_anonim: e.target.checked })} />
            Tampilkan sebagai Anonim
          </label>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" style={styles.btnEdit} onClick={() => setShowForm(false)}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Posting'}</button>
          </div>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Judul Cerita</th>
              <th style={styles.th}>Penulis</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Interaksi</th>
              <th style={styles.th}>Tanggal</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: i === posts.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#011837' }}>{p.judul}</td>
                <td style={{ ...styles.td, color: '#475569' }}>
                  {p.penulis}{p.is_anonim ? ' (Anonim)' : ''}
                </td>
                <td style={styles.td}>
                  <span style={styles.badge}>{p.kategori}</span>
                </td>
                <td style={{ ...styles.td, color: '#64748b', whiteSpace: 'nowrap' }}>
                  {p.jumlah_suka} suka · {p.comments.length} kom.
                </td>
                <td style={{ ...styles.td, color: '#64748b', whiteSpace: 'nowrap' }}>{p.tanggal_label}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={styles.btnEdit} onClick={() => setSelected(p)}>Detail</button>
                    <button style={styles.btnEdit} onClick={() => openEdit(p)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus cerita "${p.judul}"?`)) deleteCerita(p.id);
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

      {activeSelected && (
        <div style={styles.overlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 6px', color: '#011837' }}>{activeSelected.judul}</h3>
            <p style={{ margin: '0 0 12px', fontSize: 12.5, color: '#64748b' }}>
              {activeSelected.penulis} {activeSelected.is_anonim ? '(Anonim di APK)' : ''} · {activeSelected.kategori} · {activeSelected.tanggal_label}
            </p>
            <div style={styles.contentBox}>{activeSelected.konten}</div>

            <h4 style={{ margin: '18px 0 8px', color: '#011837' }}>
              Komentar ({activeSelected.comments.length})
            </h4>
            {activeSelected.comments.length === 0 ? (
              <p style={{ fontSize: 13, color: '#94a3b8' }}>Belum ada komentar.</p>
            ) : (
              activeSelected.comments.map((cm) => (
                <div key={cm.id} style={styles.commentItem}>
                  <div>
                    <strong style={{ fontSize: 12.5, color: '#011837' }}>
                      {cm.penulis} {cm.is_anonim ? '(Anonim)' : ''}
                    </strong>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: '#475569' }}>{cm.isi}</p>
                  </div>
                  <button
                    style={styles.btnHapus}
                    onClick={() => deleteCeritaComment(activeSelected.id, cm.id)}
                  >
                    Hapus
                  </button>
                </div>
              ))
            )}
            <button style={{ ...styles.primaryBtn, width: '100%', marginTop: 18 }} onClick={() => setSelected(null)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 24 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { backgroundColor: '#fff', padding: 18, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 780 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 18px', fontSize: 13, fontWeight: 600 },
  td: { padding: '15px 18px', fontSize: 13 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 700 },
  btnEdit: { padding: '7px 11px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 11px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(1,24,55,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 20, zIndex: 1000 },
  modal: { backgroundColor: '#fff', width: '100%', maxWidth: 520, maxHeight: '88vh', overflowY: 'auto', borderRadius: 18, padding: 24 },
  contentBox: { padding: 14, borderRadius: 12, backgroundColor: '#f8fafc', fontSize: 13.5, lineHeight: 1.65, color: '#334155' },
  commentItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, border: '1px solid #f1f5f9', marginBottom: 8 },
};
