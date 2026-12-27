import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { FaseSiklusRecord } from '../../types/ovulla';

export default function Fase() {
  const { fases, saveFase, deleteFase } = useOvullaStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    kode: '',
    nama: '',
    hari_mulai: 1,
    hari_selesai: 5,
    ringkasan: '',
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({ kode: '', nama: '', hari_mulai: 1, hari_selesai: 5, ringkasan: '' });
    setShowForm(true);
  };

  const openEdit = (f: FaseSiklusRecord) => {
    setEditingId(f.id);
    setForm({
      kode: f.kode,
      nama: f.nama,
      hari_mulai: f.hari_mulai,
      hari_selesai: f.hari_selesai,
      ringkasan: f.ringkasan,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim()) return;
    const mulai = Number(form.hari_mulai) || 1;
    const selesai = Number(form.hari_selesai) || mulai;
    saveFase(
      {
        kode: form.kode.trim() || form.nama.trim().toLowerCase().replace(/\s+/g, '_'),
        nama: form.nama.trim(),
        hari_mulai: mulai,
        hari_selesai: selesai,
        rentang_hari: mulai === selesai ? `Hari ${mulai}` : `Hari ${mulai} - ${selesai}`,
        ringkasan: form.ringkasan.trim(),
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
          <h1 style={styles.title}>Fase Siklus</h1>
          <p style={styles.subtitle}>Master data fase siklus menstruasi yang ditampilkan di aplikasi.</p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Fase</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <div style={styles.grid}>
            <input required placeholder="Nama fase" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} style={styles.input} />
            <input placeholder="Kode (mis: luteal)" value={form.kode} onChange={(e) => setForm({ ...form, kode: e.target.value })} style={styles.input} />
            <input type="number" min={1} max={45} placeholder="Hari mulai" value={form.hari_mulai} onChange={(e) => setForm({ ...form, hari_mulai: Number(e.target.value) })} style={styles.input} />
            <input type="number" min={1} max={45} placeholder="Hari selesai" value={form.hari_selesai} onChange={(e) => setForm({ ...form, hari_selesai: Number(e.target.value) })} style={styles.input} />
          </div>
          <input required placeholder="Ringkasan penjelasan fase" value={form.ringkasan} onChange={(e) => setForm({ ...form, ringkasan: e.target.value })} style={styles.input} />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" style={styles.btnEdit} onClick={() => setShowForm(false)}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Simpan'}</button>
          </div>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Fase</th>
              <th style={styles.th}>Rentang Hari</th>
              <th style={styles.th}>Ringkasan</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {fases.map((f, i) => (
              <tr key={f.id} style={{ borderBottom: i === fases.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 700, color: '#011837', whiteSpace: 'nowrap' }}>{f.nama}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{f.rentang_hari}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{f.ringkasan}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnEdit} onClick={() => openEdit(f)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus fase "${f.nama}"?`)) deleteFase(f.id);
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 24 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { backgroundColor: '#fff', padding: 18, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 680 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 20px', fontSize: 13, fontWeight: 600 },
  td: { padding: '15px 20px', fontSize: 13 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' },
  btnEdit: { padding: '7px 12px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 12px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
