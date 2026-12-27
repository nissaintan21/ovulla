import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import { MODE_LABELS } from '../../types/ovulla';
import type { ModeKode, PolaSiklus, StatusUser, UserRecord } from '../../types/ovulla';
import {
  computeCycleSummary,
  computeNextKbSchedule,
  formatFeatureLabel,
  formatFeatureValue,
  formatIntervalLabel,
  toIsoDate,
} from '../../utils/cycleHelpers';

interface PasienProps {
  onWriteNote?: (userId: string) => void;
}

export default function PasienSaya({ onWriteNote }: PasienProps) {
  const {
    users: patients,
    alatKb,
    hasilScreening,
    promilLogs,
    edukasi,
    session,
    saveUser,
    deleteUser,
  } = useOvullaStore();

  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState<'Semua' | ModeKode>('Semua');
  const [selectedPatient, setSelectedPatient] = useState<UserRecord | null>(null);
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
    alat_kb_id: string;
    kb_tanggal_mulai: string;
    kb_interval_hari: number;
    kb_jam_pengingat: string;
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
    alat_kb_id: '',
    kb_tanggal_mulai: toIsoDate(new Date()),
    kb_interval_hari: 1,
    kb_jam_pengingat: '20:00',
  });

  const filteredPatients = patients.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase());
    const matchMode = filterMode === 'Semua' || p.mode_aktif === filterMode;
    return matchSearch && matchMode;
  });

  const activeSelected = selectedPatient
    ? patients.find((p) => p.id === selectedPatient.id) ?? null
    : null;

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
      alat_kb_id: '',
      kb_tanggal_mulai: toIsoDate(new Date()),
      kb_interval_hari: 1,
      kb_jam_pengingat: '20:00',
    });
    setShowForm(true);
  };

  const openEdit = (p: UserRecord) => {
    setEditingId(p.id);
    setForm({
      nama: p.nama,
      email: p.email,
      no_telepon: p.no_telepon,
      usia: p.usia,
      mode_aktif: p.mode_aktif,
      panjang_siklus: p.panjang_siklus,
      durasi_haid: p.durasi_haid,
      tanggal_haid_terakhir: p.tanggal_haid_terakhir,
      pola_siklus: p.pola_siklus,
      status: p.status,
      alat_kb_id: p.kb_plan?.alat_kb_id ?? '',
      kb_tanggal_mulai: p.kb_plan?.tanggal_mulai ?? toIsoDate(new Date()),
      kb_interval_hari: p.kb_plan?.interval_hari ?? 1,
      kb_jam_pengingat: p.kb_plan?.jam_pengingat ?? '20:00',
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama.trim() || !form.email.trim()) return;
    const existing = editingId ? patients.find((p) => p.id === editingId) : null;
    const selectedAlat = alatKb.find((k) => k.id === form.alat_kb_id);
    const kbPlan =
      form.mode_aktif === 'kontrasepsi' && selectedAlat
        ? {
            alat_kb_id: selectedAlat.id,
            metode_kb: selectedAlat.nama,
            kategori: selectedAlat.kategori,
            tanggal_mulai: form.kb_tanggal_mulai,
            interval_hari: Number(form.kb_interval_hari) || selectedAlat.interval_hari,
            jam_pengingat: form.kb_jam_pengingat || '20:00',
            pengingat_aktif: true,
            terakhir_selesai: existing?.kb_plan?.terakhir_selesai,
            catatan: existing?.kb_plan?.catatan,
          }
        : existing?.kb_plan && form.mode_aktif === 'kontrasepsi'
          ? existing.kb_plan
          : null;

    saveUser(
      {
        nama: form.nama.trim(),
        email: form.email.trim(),
        no_telepon: form.no_telepon.trim(),
        tanggal_lahir: existing?.tanggal_lahir ?? '2000-01-01',
        usia: Number(form.usia) || 24,
        mode_aktif: form.mode_aktif,
        panjang_siklus: Number(form.panjang_siklus) || 28,
        durasi_haid: Number(form.durasi_haid) || 5,
        tanggal_haid_terakhir: form.tanggal_haid_terakhir,
        pola_siklus: form.pola_siklus,
        gejala_terakhir: existing?.gejala_terakhir ?? [],
        status: form.status,
        konsultasi_terakhir: existing?.konsultasi_terakhir ?? '-',
        bidan_id: existing?.bidan_id ?? session?.bidanId ?? 'bdn-001',
        notifikasi_aktif: existing?.notifikasi_aktif ?? true,
        kb_plan: kbPlan,
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: 1120 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Pasien Saya</h1>
          <p style={styles.subtitle}>
            Data siklus, jadwal/periode KB aktif, log tes promil, dan hasil screening pasien tersimpan otomatis di sini.
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Pasien</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 10px', color: '#011837' }}>
            {editingId ? 'Edit Data Pasien' : 'Tambah Pasien Baru'}
          </h3>
          <div style={styles.grid}>
            <input required placeholder="Nama lengkap" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} style={styles.input} />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={styles.input} />
            <input placeholder="No. Telepon" value={form.no_telepon} onChange={(e) => setForm({ ...form, no_telepon: e.target.value })} style={styles.input} />
            <input type="number" min={12} max={60} placeholder="Usia" value={form.usia} onChange={(e) => setForm({ ...form, usia: Number(e.target.value) })} style={styles.input} />
            <select value={form.mode_aktif} onChange={(e) => setForm({ ...form, mode_aktif: e.target.value as ModeKode })} style={styles.input}>
              <option value="menstruasi">Mode Menstruasi</option>
              <option value="promil">Mode Promil</option>
              <option value="kontrasepsi">Mode Kontrasepsi (KB)</option>
            </select>
            <input type="date" title="HPHT" value={form.tanggal_haid_terakhir} onChange={(e) => setForm({ ...form, tanggal_haid_terakhir: e.target.value })} style={styles.input} />
            <input type="number" min={16} max={45} placeholder="Panjang siklus" value={form.panjang_siklus} onChange={(e) => setForm({ ...form, panjang_siklus: Number(e.target.value) })} style={styles.input} />
            <input type="number" min={1} max={14} placeholder="Durasi haid" value={form.durasi_haid} onChange={(e) => setForm({ ...form, durasi_haid: Number(e.target.value) })} style={styles.input} />
            <select value={form.pola_siklus} onChange={(e) => setForm({ ...form, pola_siklus: e.target.value as PolaSiklus })} style={styles.input}>
              <option value="Teratur">Teratur</option>
              <option value="Tidak Teratur">Tidak Teratur</option>
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as StatusUser })} style={styles.input}>
              <option value="Aktif">Aktif</option>
              <option value="Tidak Aktif">Tidak Aktif</option>
            </select>
          </div>

          {form.mode_aktif === 'kontrasepsi' && (
            <div style={styles.kbSubBox}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#011837', marginBottom: 8 }}>
                Pengaturan Periode / Jadwal KB Aktif (Sesuai APK)
              </div>
              <div style={styles.grid}>
                <select
                  value={form.alat_kb_id}
                  onChange={(e) => {
                    const alat = alatKb.find((k) => k.id === e.target.value);
                    setForm({
                      ...form,
                      alat_kb_id: e.target.value,
                      kb_interval_hari: alat?.interval_hari ?? form.kb_interval_hari,
                    });
                  }}
                  style={styles.input}
                >
                  <option value="">Pilih metode KB</option>
                  {alatKb.map((k) => (
                    <option key={k.id} value={k.id}>{k.nama} ({k.kategori})</option>
                  ))}
                </select>
                <input type="date" value={form.kb_tanggal_mulai} onChange={(e) => setForm({ ...form, kb_tanggal_mulai: e.target.value })} style={styles.input} />
                <input type="number" min={0} placeholder="Periode/interval (hari)" value={form.kb_interval_hari} onChange={(e) => setForm({ ...form, kb_interval_hari: Number(e.target.value) })} style={styles.input} />
                <input type="time" value={form.kb_jam_pengingat} onChange={(e) => setForm({ ...form, kb_jam_pengingat: e.target.value })} style={styles.input} />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 10 }}>
            <button type="button" style={styles.btnSecondary} onClick={() => setShowForm(false)}>Batal</button>
            <button type="submit" style={styles.primaryBtn}>{editingId ? 'Simpan Perubahan' : 'Simpan Pasien'}</button>
          </div>
        </form>
      )}

      <div style={styles.tableCard}>
        <div style={styles.filterContainer}>
          <input
            type="text"
            placeholder="Cari nama atau email pasien..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...styles.input, flex: 1, minWidth: 220 }}
          />
          <select
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value as 'Semua' | ModeKode)}
            style={{ ...styles.input, width: 190 }}
          >
            <option value="Semua">Semua Mode</option>
            <option value="menstruasi">Mode Menstruasi</option>
            <option value="promil">Mode Promil</option>
            <option value="kontrasepsi">Mode Kontrasepsi</option>
          </select>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Pasien</th>
                <th style={styles.th}>Mode</th>
                <th style={styles.th}>Siklus &amp; Fase</th>
                <th style={styles.th}>KB / Screening Terakhir</th>
                <th style={styles.th}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((p) => {
                const cyc = computeCycleSummary(p);
                const latestScr = hasilScreening.find((h) => h.user_id === p.id);
                const nextKb = p.kb_plan ? computeNextKbSchedule(p.kb_plan) : null;

                return (
                  <tr key={p.id}>
                    <td style={styles.td}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={styles.avatar}>{p.nama.charAt(0)}</div>
                        <div>
                          <div style={{ fontWeight: 700, color: '#011837' }}>{p.nama} ({p.usia} thn)</div>
                          <div style={{ fontSize: 11.5, color: '#64748b' }}>{p.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.badgePink}>{MODE_LABELS[p.mode_aktif]}</span>
                    </td>
                    <td style={styles.td}>
                      <div style={{ fontWeight: 600, color: '#011837' }}>
                        Hari ke-{cyc.cycleDay} · {cyc.fase}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>
                        {p.panjang_siklus} hr / haid {p.durasi_haid} hr ({p.pola_siklus})
                      </div>
                    </td>
                    <td style={styles.td}>
                      {p.kb_plan ? (
                        <div>
                          <div style={{ fontWeight: 700, color: '#011837' }}>{p.kb_plan.metode_kb}</div>
                          <div style={{ fontSize: 11.5, color: '#dc2e68' }}>
                            {formatIntervalLabel(p.kb_plan.interval_hari)} · {nextKb?.nextDateLabel}
                          </div>
                        </div>
                      ) : latestScr ? (
                        <div>
                          <div style={{ fontWeight: 700, color: '#011837' }}>
                            {latestScr.jenis === 'pcos' ? 'PCOS' : 'Kesuburan'}: {latestScr.label}
                          </div>
                          <div style={{ fontSize: 11.5, color: '#64748b' }}>
                            Skor {latestScr.skor}/{latestScr.skor_maks} · {latestScr.tanggal_label}
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: '#94a3b8' }}>Belum ada screening</span>
                      )}
                    </td>
                    <td style={styles.td}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button onClick={() => setSelectedPatient(p)} style={styles.detailBtn}>Detail</button>
                        <button onClick={() => openEdit(p)} style={styles.btnSecondary}>Edit</button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus pasien ${p.nama}?`)) deleteUser(p.id);
                          }}
                          style={styles.btnDelete}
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

      {activeSelected && (() => {
        const cyc = computeCycleSummary(activeSelected);
        const scrList = hasilScreening.filter((h) => h.user_id === activeSelected.id);
        const logs = promilLogs.filter((l) => l.user_id === activeSelected.id);
        const notes = edukasi.filter((e) => e.user_id === activeSelected.id);
        const kbNext = activeSelected.kb_plan ? computeNextKbSchedule(activeSelected.kb_plan) : null;

        return (
          <div style={styles.overlay} onClick={() => setSelectedPatient(null)}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, color: '#011837' }}>{activeSelected.nama}</h2>
                  <div style={{ fontSize: 12.5, color: '#64748b' }}>
                    {activeSelected.usia} thn · {activeSelected.no_telepon} · {MODE_LABELS[activeSelected.mode_aktif]}
                  </div>
                </div>
                <button style={styles.closeBtn} onClick={() => setSelectedPatient(null)}>✕</button>
              </div>

              {/* 1. Ringkasan Siklus */}
              <div style={styles.sectionBox}>
                <div style={styles.boxTitle}>Ringkasan Siklus (Otomatis dari APK)</div>
                <div style={styles.kvGrid}>
                  <div><strong>Hari Siklus:</strong> Hari ke-{cyc.cycleDay} ({cyc.fase})</div>
                  <div><strong>Panjang / Durasi:</strong> {activeSelected.panjang_siklus} hr / {activeSelected.durasi_haid} hr</div>
                  <div><strong>HPHT:</strong> {activeSelected.tanggal_haid_terakhir}</div>
                  <div><strong>Pola:</strong> {activeSelected.pola_siklus}</div>
                  <div><strong>Masa Subur:</strong> {cyc.fertileRangeLabel}</div>
                  <div><strong>Prediksi Haid Berikutnya:</strong> {cyc.nextPeriodLabel}</div>
                </div>
                {activeSelected.gejala_terakhir && activeSelected.gejala_terakhir.length > 0 && (
                  <div style={{ marginTop: 8, fontSize: 12.5, color: '#475569' }}>
                    <strong>Gejala terakhir:</strong> {activeSelected.gejala_terakhir.join(', ')}
                  </div>
                )}
              </div>

              {/* 2. Info KB Aktif */}
              {activeSelected.kb_plan && (
                <div style={{ ...styles.sectionBox, backgroundColor: '#fff5f8', borderColor: '#fbd5e1' }}>
                  <div style={styles.boxTitle}>Kontrasepsi / KB Aktif</div>
                  <div style={styles.kvGrid}>
                    <div><strong>Metode:</strong> {activeSelected.kb_plan.metode_kb} ({activeSelected.kb_plan.kategori})</div>
                    <div><strong>Periode / Interval:</strong> {formatIntervalLabel(activeSelected.kb_plan.interval_hari)}</div>
                    <div><strong>Tanggal Mulai:</strong> {activeSelected.kb_plan.tanggal_mulai}</div>
                    <div><strong>Jadwal Berikutnya:</strong> {kbNext?.nextDateLabel} ({kbNext?.statusText})</div>
                    <div><strong>Jam Pengingat:</strong> {activeSelected.kb_plan.jam_pengingat} WIB</div>
                    <div><strong>Pengingat:</strong> {activeSelected.kb_plan.pengingat_aktif ? 'Aktif' : 'Nonaktif'}</div>
                  </div>
                  {activeSelected.kb_plan.catatan && (
                    <div style={{ marginTop: 6, fontSize: 12.5, color: '#475569' }}>
                      <strong>Catatan:</strong> {activeSelected.kb_plan.catatan}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Hasil Screening */}
              <div style={styles.sectionBox}>
                <div style={styles.boxTitle}>Riwayat Screening PCOS &amp; Kesuburan ({scrList.length})</div>
                {scrList.length === 0 ? (
                  <div style={{ fontSize: 12.5, color: '#94a3b8' }}>Belum ada data screening tersimpan.</div>
                ) : (
                  scrList.map((s) => (
                    <div key={s.id} style={styles.scrCard}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <strong style={{ color: '#011837', fontSize: 13 }}>
                          {s.jenis === 'pcos' ? 'Screening PCOS' : 'Cek Kesuburan'} — {s.label}
                        </strong>
                        <span style={{
                          ...styles.badgePink,
                          backgroundColor: s.tingkat_risiko === 'tinggi' ? '#fee2e2' : s.tingkat_risiko === 'sedang' ? '#fef3c7' : '#dcfce7',
                          color: s.tingkat_risiko === 'tinggi' ? '#b91c1c' : s.tingkat_risiko === 'sedang' ? '#b45309' : '#15803d',
                        }}>
                          Skor {s.skor}/{s.skor_maks}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: '#64748b', margin: '4px 0 8px' }}>{s.ringkasan}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {Object.entries(s.inputs).map(([k, v]) => (
                          <span key={k} style={styles.chip}>
                            {formatFeatureLabel(k)}: <strong>{formatFeatureValue(k, v)}</strong>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* 4. Log Tes Promil */}
              {logs.length > 0 && (
                <div style={styles.sectionBox}>
                  <div style={styles.boxTitle}>Log Tes LH &amp; hCG Promil ({logs.length})</div>
                  {logs.map((l) => (
                    <div key={l.id} style={{ fontSize: 12.5, color: '#334155', marginBottom: 6 }}>
                      <strong>[{l.jenis.toUpperCase()}] {l.hasil}</strong> · {l.tanggal_iso} {l.jam} — {l.catatan}
                    </div>
                  ))}
                </div>
              )}

              {/* 5. Catatan Bidan */}
              <div style={styles.sectionBox}>
                <div style={styles.boxTitle}>Catatan Bidan Sebelumnya ({notes.length})</div>
                {notes.length === 0 ? (
                  <div style={{ fontSize: 12.5, color: '#94a3b8' }}>Belum ada catatan untuk pasien ini.</div>
                ) : (
                  notes.map((n) => (
                    <div key={n.id} style={{ fontSize: 12.5, color: '#334155', marginBottom: 8 }}>
                      <strong>{n.judul}</strong> <span style={{ color: '#dc2e68' }}>({n.tindak_lanjut})</span>
                      <div style={{ color: '#64748b' }}>{n.isi}</div>
                    </div>
                  ))
                )}
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                {onWriteNote && (
                  <button
                    style={{ ...styles.primaryBtn, flex: 1 }}
                    onClick={() => {
                      const id = activeSelected.id;
                      setSelectedPatient(null);
                      onWriteNote(id);
                    }}
                  >
                    + Tulis Catatan Bidan untuk Pasien Ini
                  </button>
                )}
                <button style={styles.btnSecondary} onClick={() => setSelectedPatient(null)}>Tutup</button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 800, color: '#011837', margin: 0 },
  subtitle: { fontSize: 13.5, color: '#64748b', marginTop: 6 },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  formCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 10 },
  kbSubBox: { marginTop: 12, padding: 14, borderRadius: 12, backgroundColor: '#fff5f8', border: '1px solid #fbd5e1' },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13 },
  tableCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9' },
  filterContainer: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 },
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 820 },
  th: { padding: '13px 12px', backgroundColor: '#fff7f9', color: '#64748b', fontSize: 12, fontWeight: 700, borderBottom: '1px solid #f0e4e9' },
  td: { padding: '14px 12px', fontSize: 12.5, color: '#475569', borderBottom: '1px solid #f1f5f9', verticalAlign: 'middle' },
  avatar: { width: 34, height: 34, borderRadius: '50%', backgroundColor: '#ffe0e9', color: '#dc2e68', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 },
  badgePink: { padding: '4px 10px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#dc2e68', fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' },
  detailBtn: { backgroundColor: '#011837', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { backgroundColor: '#fff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '7px 11px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(1,24,55,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 18, zIndex: 1000 },
  modal: { backgroundColor: '#fff', width: '100%', maxWidth: 640, maxHeight: '90vh', overflowY: 'auto', borderRadius: 20, padding: 24 },
  closeBtn: { border: 'none', backgroundColor: '#fce4ec', color: '#dc2e68', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', fontWeight: 700 },
  sectionBox: { padding: 14, borderRadius: 14, backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', marginBottom: 12 },
  boxTitle: { fontSize: 13, fontWeight: 800, color: '#011837', marginBottom: 8 },
  kvGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 6, fontSize: 12.5, color: '#334155' },
  scrCard: { padding: 11, borderRadius: 10, backgroundColor: '#fff', border: '1px solid #e2e8f0', marginBottom: 8 },
  chip: { padding: '3px 8px', borderRadius: 6, backgroundColor: '#f1f5f9', fontSize: 11, color: '#334155' },
};
