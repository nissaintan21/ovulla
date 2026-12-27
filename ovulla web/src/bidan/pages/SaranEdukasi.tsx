import React, { useEffect, useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { MODE_LABELS } from '../../types/ovulla';
import type { EdukasiBidanRecord, StatusCatatanBidan } from '../../types/ovulla';
import {
  computeCycleSummary,
  formatIntervalLabel,
  formatIsoToLabel,
  toIsoDate,
} from '../../utils/cycleHelpers';

interface CatatanBidanProps {
  preselectedUserId?: string | null;
  onClearPreselect?: () => void;
}

export default function SaranEdukasi({
  preselectedUserId,
  onClearPreselect,
}: CatatanBidanProps) {
  const {
    users,
    hasilScreening,
    edukasi: notes,
    session,
    saveEdukasi,
    deleteEdukasi,
  } = useOvullaStore();

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    user_id: string;
    judul: string;
    kategori: string;
    tindak_lanjut: string;
    ref_screening_id: string;
    status: StatusCatatanBidan;
    isi: string;
  }>({
    user_id: '',
    judul: '',
    kategori: 'Siklus Menstruasi',
    tindak_lanjut: 'Pantau Siklus',
    ref_screening_id: '',
    status: 'Aktif',
    isi: '',
  });

  useEffect(() => {
    if (preselectedUserId) {
      setEditingId(null);
      setFormData({
        user_id: preselectedUserId,
        judul: '',
        kategori: 'Siklus Menstruasi',
        tindak_lanjut: 'Pantau Siklus',
        ref_screening_id: '',
        status: 'Aktif',
        isi: '',
      });
      setShowForm(true);
      onClearPreselect?.();
    }
  }, [preselectedUserId, onClearPreselect]);

  const selectedUser = users.find((u) => u.id === formData.user_id) ?? null;
  const userScreenings = selectedUser
    ? hasilScreening.filter((s) => s.user_id === selectedUser.id)
    : [];

  const filtered = notes.filter((item) =>
    `${item.judul} ${item.pasien_nama} ${item.kategori} ${item.tindak_lanjut}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
      user_id: '',
      judul: '',
      kategori: 'Siklus Menstruasi',
      tindak_lanjut: 'Pantau Siklus',
      ref_screening_id: '',
      status: 'Aktif',
      isi: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (item: EdukasiBidanRecord) => {
    setFormData({
      user_id: item.user_id,
      judul: item.judul,
      kategori: item.kategori,
      tindak_lanjut: item.tindak_lanjut,
      ref_screening_id: item.ref_screening_id ?? '',
      status: item.status,
      isi: item.isi,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !formData.judul.trim() || !formData.isi.trim()) return;
    const todayIso = toIsoDate(new Date());

    saveEdukasi(
      {
        user_id: selectedUser.id,
        pasien_nama: selectedUser.nama,
        bidan_id: session?.bidanId ?? 'bdn-001',
        nama_bidan: session?.nama ?? 'Bidan Mitra',
        judul: formData.judul.trim(),
        kategori: formData.kategori,
        tindak_lanjut: formData.tindak_lanjut,
        ref_screening_id: formData.ref_screening_id || null,
        status: formData.status,
        dibaca_user: false,
        isi: formData.isi.trim(),
        tanggal_iso: todayIso,
        tanggal_label: formatIsoToLabel(todayIso),
      },
      editingId
    );
    resetForm();
  };

  return (
    <div style={{ width: '100%', maxWidth: 1080 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Catatan Bidan (Saran &amp; Edukasi)</h1>
          <p style={styles.subtitle}>
            Tulis arahan &amp; tindak lanjut untuk pasien berdasarkan siklus, KB aktif, dan hasil screening — tampil di menu <b>Catatan Bidan</b> pada APK pasien.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={() => { resetForm(); setShowForm(true); }}>
          + Tulis Catatan Bidan
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 10px', color: '#011837' }}>
            {editingId ? 'Edit Catatan Bidan' : 'Tulis Catatan Baru'}
          </h3>

          <div style={styles.grid}>
            <select
              required
              value={formData.user_id}
              onChange={(e) => setFormData({ ...formData, user_id: e.target.value, ref_screening_id: '' })}
              style={styles.input}
            >
              <option value="">Pilih pasien</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.nama} ({MODE_LABELS[u.mode_aktif]})</option>
              ))}
            </select>
            <select value={formData.kategori} onChange={(e) => setFormData({ ...formData, kategori: e.target.value })} style={styles.input}>
              <option>Siklus Menstruasi</option>
              <option>Screening PCOS</option>
              <option>Kesuburan &amp; Promil</option>
              <option>Kontrasepsi (KB)</option>
              <option>Kesehatan Reproduksi</option>
            </select>
            <select value={formData.tindak_lanjut} onChange={(e) => setFormData({ ...formData, tindak_lanjut: e.target.value })} style={styles.input}>
              <option>Pantau Siklus</option>
              <option>Lanjutkan KB</option>
              <option>Jadwal Kontrol Ulang</option>
              <option>Rujuk Sp.OG / USG</option>
              <option>Perbaiki Pola Hidup</option>
            </select>
            <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as StatusCatatanBidan })} style={styles.input}>
              <option value="Aktif">Aktif</option>
              <option value="Perlu Follow-up">Perlu Follow-up</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          {selectedUser && (() => {
            const cyc = computeCycleSummary(selectedUser);
            return (
              <div style={styles.contextCard}>
                <div style={{ fontWeight: 800, fontSize: 12.5, color: '#011837', marginBottom: 4 }}>
                  Data Otomatis Pasien (Tidak Perlu Tanya Ulang)
                </div>
                <div style={{ fontSize: 12.5, color: '#334155' }}>
                  <strong>Siklus:</strong> Hari ke-{cyc.cycleDay} ({cyc.fase}) · {selectedUser.panjang_siklus} hr / haid {selectedUser.durasi_haid} hr ({selectedUser.pola_siklus})
                </div>
                {selectedUser.kb_plan && (
                  <div style={{ fontSize: 12.5, color: '#334155', marginTop: 2 }}>
                    <strong>KB Aktif:</strong> {selectedUser.kb_plan.metode_kb} ({formatIntervalLabel(selectedUser.kb_plan.interval_hari)}) · Mulai {selectedUser.kb_plan.tanggal_mulai}
                  </div>
                )}
                {userScreenings.length > 0 && (
                  <div style={{ marginTop: 6 }}>
                    <select
                      value={formData.ref_screening_id}
                      onChange={(e) => setFormData({ ...formData, ref_screening_id: e.target.value })}
                      style={styles.input}
                    >
                      <option value="">Tautkan ke hasil screening (opsional)</option>
                      {userScreenings.map((s) => (
                        <option key={s.id} value={s.id}>
                          [{s.jenis.toUpperCase()}] {s.label} — Skor {s.skor}/{s.skor_maks} ({s.tanggal_label})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            );
          })()}

          <input required placeholder="Judul catatan (mis: Tindak lanjut siklus 34 hari)" value={formData.judul} onChange={(e) => setFormData({ ...formData, judul: e.target.value })} style={{ ...styles.input, marginTop: 10 }} />
          <textarea required rows={4} placeholder="Isi catatan / arahan bidan setelah melihat data siklus & screening pasien..." value={formData.isi} onChange={(e) => setFormData({ ...formData, isi: e.target.value })} style={{ ...styles.input, marginTop: 10, resize: 'vertical' }} />

          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 10 }}>
            <button type="button" style={styles.btnSecondary} onClick={resetForm}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Kirim Catatan'}</button>
          </div>
        </form>
      )}

      <div style={styles.contentCard}>
        <input
          placeholder="Cari judul, kategori, tindak lanjut, atau nama pasien..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...styles.input, marginBottom: 16 }}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map((item) => (
            <div key={item.id} style={styles.noteItem}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 6 }}>
                  <span style={styles.badgePink}>{item.kategori}</span>
                  <span style={styles.badgeNavy}>{item.tindak_lanjut}</span>
                  <span style={{
                    ...styles.badgePink,
                    backgroundColor: item.status === 'Perlu Follow-up' ? '#fef3c7' : item.status === 'Selesai' ? '#dcfce7' : '#e0f2fe',
                    color: item.status === 'Perlu Follow-up' ? '#b45309' : item.status === 'Selesai' ? '#15803d' : '#0369a1',
                  }}>
                    {item.status}
                  </span>
                  <span style={{ fontSize: 12, color: '#94a3b8' }}>{item.tanggal_label}</span>
                </div>
                <h3 style={{ margin: '6px 0', fontSize: 16, color: '#011837' }}>{item.judul}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.65 }}>{item.isi}</p>
                <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 8 }}>
                  Untuk pasien: <strong style={{ color: '#011837' }}>{item.pasien_nama}</strong>
                  {item.ref_screening_id && ' · Terkait hasil screening'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={styles.btnSecondary} onClick={() => handleEdit(item)}>Edit</button>
                <button
                  style={styles.btnDelete}
                  onClick={() => {
                    if (window.confirm(`Hapus catatan "${item.judul}"?`)) deleteEdukasi(item.id);
                  }}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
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
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10 },
  contextCard: { marginTop: 12, padding: 13, borderRadius: 12, backgroundColor: '#f4f8fc', border: '1px solid #dce7f5' },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13 },
  contentCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9' },
  noteItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, padding: 16, borderRadius: 14, border: '1px solid #eef2f7', backgroundColor: '#fff' },
  badgePink: { padding: '4px 10px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 11.5, fontWeight: 700 },
  badgeNavy: { padding: '4px 10px', borderRadius: 99, backgroundColor: '#f1f5f9', color: '#011837', fontSize: 11.5, fontWeight: 700 },
  btnSecondary: { backgroundColor: '#fff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '7px 11px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
