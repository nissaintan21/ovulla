import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { MODE_LABELS } from '../../types/ovulla';
import type { ModeKode, PolaSiklus, StatusUser, UserRecord } from '../../types/ovulla';
import { formatIntervalLabel, toIsoDate } from '../../utils/cycleHelpers';

export default function Pengguna() {
  const { users, bidans, hasilScreening, saveUser, deleteUser } = useOvullaStore();
  const [selected, setSelected] = useState<UserRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    nama: string;
    email: string;
    no_telepon: string;
    usia: number;
    mode_aktif: ModeKode;
    panjang_siklus: number;
    durasi_haid: number;
    tanggal_haid_terakhir: string;
    pola_siklus: PolaSiklus;
    status: StatusUser;
    bidan_id: string;
  }>({
    nama: '',
    email: '',
    no_telepon: '',
    usia: 24,
    mode_aktif: 'menstruasi',
    panjang_siklus: 28,
    durasi_haid: 5,
    tanggal_haid_terakhir: toIsoDate(new Date()),
    pola_siklus: 'Teratur',
    status: 'Aktif',
    bidan_id: bidans[0]?.id ?? 'bdn-001',
  });

  const openCreate = () => {
    setEditingId(null);
    setForm({
      nama: '',
      email: '',
      no_telepon: '',
      usia: 24,
      mode_aktif: 'menstruasi',
      panjang_siklus: 28,
      durasi_haid: 5,
      tanggal_haid_terakhir: toIsoDate(new Date()),
      pola_siklus: 'Teratur',
      status: 'Aktif',
      bidan_id: bidans[0]?.id ?? 'bdn-001',
    });
    setShowForm(true);
  };

  const openEdit = (u: UserRecord) => {
    setEditingId(u.id);
    setForm({
      nama: u.nama,
      email: u.email,
      no_telepon: u.no_telepon,
      usia: u.usia,
      mode_aktif: u.mode_aktif,
      panjang_siklus: u.panjang_siklus,
      durasi_haid: u.durasi_haid,
      tanggal_haid_terakhir: u.tanggal_haid_terakhir,
      pola_siklus: u.pola_siklus,
      status: u.status,
      bidan_id: u.bidan_id ?? '',
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.email.trim()) return;
    const existing = editingId ? users.find((u) => u.id === editingId) : null;
    const birthYear = new Date().getFullYear() - (Number(form.usia) || 24);
    saveUser(
      {
        nama: form.nama.trim(),
        email: form.email.trim(),
        no_telepon: form.no_telepon.trim(),
        tanggal_lahir: existing?.tanggal_lahir ?? `${birthYear}-05-14`,
        usia: Number(form.usia) || 24,
        mode_aktif: form.mode_aktif,
        panjang_siklus: Number(form.panjang_siklus) || 28,
        durasi_haid: Number(form.durasi_haid) || 5,
        tanggal_haid_terakhir: form.tanggal_haid_terakhir,
        pola_siklus: form.pola_siklus,
        gejala_terakhir: existing?.gejala_terakhir ?? [],
        status: form.status,
        konsultasi_terakhir: existing?.konsultasi_terakhir ?? '-',
        bidan_id: form.bidan_id || null,
        notifikasi_aktif: existing?.notifikasi_aktif ?? true,
        kb_plan: existing?.kb_plan ?? null,
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  const getBidanName = (id: string | null) =>
    bidans.find((b) => b.id === id)?.nama ?? 'Belum ditugaskan';

  return (
    <div style={{ maxWidth: 1080 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Pengguna APK</h1>
          <p style={styles.subtitle}>
            Kelola akun pengguna, mode aktif, siklus, dan penugasan Bidan Mitra pendamping.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Pengguna</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 8px', color: '#011837' }}>
            {editingId ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}
          </h3>
          <div style={styles.grid}>
            <input required placeholder="Nama lengkap" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} style={styles.input} />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={styles.input} />
            <input placeholder="No. Telepon" value={form.no_telepon} onChange={(e) => setForm({ ...form, no_telepon: e.target.value })} style={styles.input} />
            <input type="number" min={12} max={60} placeholder="Usia" value={form.usia} onChange={(e) => setForm({ ...form, usia: Number(e.target.value) })} style={styles.input} />
            <select value={form.mode_aktif} onChange={(e) => setForm({ ...form, mode_aktif: e.target.value as ModeKode })} style={styles.input}>
              <option value="menstruasi">Mode Menstruasi</option>
              <option value="promil">Mode Promil</option>
              <option value="kontrasepsi">Mode Kontrasepsi</option>
            </select>
            <select value={form.bidan_id} onChange={(e) => setForm({ ...form, bidan_id: e.target.value })} style={styles.input}>
              <option value="">Tanpa Bidan Mitra</option>
              {bidans.map((b) => (
                <option key={b.id} value={b.id}>{b.nama}</option>
              ))}
            </select>
            <input type="number" min={16} max={45} placeholder="Panjang siklus (hari)" value={form.panjang_siklus} onChange={(e) => setForm({ ...form, panjang_siklus: Number(e.target.value) })} style={styles.input} />
            <input type="number" min={1} max={14} placeholder="Durasi haid (hari)" value={form.durasi_haid} onChange={(e) => setForm({ ...form, durasi_haid: Number(e.target.value) })} style={styles.input} />
            <input type="date" value={form.tanggal_haid_terakhir} onChange={(e) => setForm({ ...form, tanggal_haid_terakhir: e.target.value })} style={styles.input} />
            <select value={form.pola_siklus} onChange={(e) => setForm({ ...form, pola_siklus: e.target.value as PolaSiklus })} style={styles.input}>
              <option value="Teratur">Teratur</option>
              <option value="Tidak Teratur">Tidak Teratur</option>
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as StatusUser })} style={styles.input}>
              <option value="Aktif">Aktif</option>
              <option value="Tidak Aktif">Tidak Aktif</option>
            </select>
          </div>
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
              <th style={styles.th}>Nama &amp; Email</th>
              <th style={styles.th}>Mode Aktif</th>
              <th style={styles.th}>Siklus</th>
              <th style={styles.th}>Bidan Pendamping</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} style={{ borderBottom: i === users.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={styles.td}>
                  <div style={{ fontWeight: 700, color: '#011837' }}>{u.nama}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{u.email}</div>
                </td>
                <td style={styles.td}>
                  <span style={styles.badge}>{MODE_LABELS[u.mode_aktif]}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569', whiteSpace: 'nowrap' }}>
                  {u.panjang_siklus} hr / {u.durasi_haid} hr · {u.pola_siklus}
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{getBidanName(u.bidan_id)}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, backgroundColor: u.status === 'Aktif' ? '#dcfce7' : '#f1f5f9', color: u.status === 'Aktif' ? '#15803d' : '#64748b' }}>
                    {u.status}
                  </span>
                </td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={styles.btnEdit} onClick={() => setSelected(u)}>Detail</button>
                    <button style={styles.btnEdit} onClick={() => openEdit(u)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus pengguna ${u.nama}?`)) deleteUser(u.id);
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

      {selected && (
        <div style={styles.overlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 12px', color: '#011837' }}>Detail Pengguna — {selected.nama}</h3>
            <div style={styles.infoBox}>
              <div><strong>Email:</strong> {selected.email}</div>
              <div><strong>Telepon:</strong> {selected.no_telepon || '-'}</div>
              <div><strong>Mode:</strong> {MODE_LABELS[selected.mode_aktif]}</div>
              <div><strong>Siklus:</strong> {selected.panjang_siklus} hari (durasi haid {selected.durasi_haid} hari, {selected.pola_siklus})</div>
              <div><strong>HPHT:</strong> {selected.tanggal_haid_terakhir}</div>
              <div><strong>Bidan Mitra:</strong> {getBidanName(selected.bidan_id)}</div>
              {selected.kb_plan && (
                <div>
                  <strong>KB Aktif:</strong> {selected.kb_plan.metode_kb} ({formatIntervalLabel(selected.kb_plan.interval_hari)})
                </div>
              )}
              <div>
                <strong>Total Screening:</strong> {hasilScreening.filter((h) => h.user_id === selected.id).length} kali
              </div>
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 24 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 860 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 16px', fontSize: 13, fontWeight: 600 },
  td: { padding: '14px 16px', fontSize: 13 },
  badge: { padding: '4px 11px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' },
  btnEdit: { padding: '7px 11px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 11px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(1,24,55,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 20, zIndex: 1000 },
  modal: { backgroundColor: '#fff', width: '100%', maxWidth: 460, borderRadius: 18, padding: 24 },
  infoBox: { display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: '#334155', lineHeight: 1.6 },
};
