import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { JenisScreening, PertanyaanScreeningRecord } from '../../types/ovulla';

export default function Pertanyaan() {
  const { pertanyaan: items, savePertanyaan, deletePertanyaan, setPertanyaan } = useOvullaStore();
  const [filterJenis, setFilterJenis] = useState<'semua' | JenisScreening>('semua');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{
    jenis: JenisScreening;
    urutan_fitur: number;
    feature_key: string;
    teks: string;
    tipe_input: 'angka' | 'pilihan';
    opsi: string;
  }>({
    jenis: 'pcos',
    urutan_fitur: 0,
    feature_key: '',
    teks: '',
    tipe_input: 'pilihan',
    opsi: '',
  });

  const filtered =
    filterJenis === 'semua'
      ? items
      : items.filter((item) => item.jenis === filterJenis);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      jenis: 'pcos',
      urutan_fitur: filtered.length,
      feature_key: '',
      teks: '',
      tipe_input: 'pilihan',
      opsi: '',
    });
    setShowForm(true);
  };

  const openEdit = (item: PertanyaanScreeningRecord) => {
    setEditingId(item.id);
    setForm({
      jenis: item.jenis,
      urutan_fitur: item.urutan_fitur,
      feature_key: item.feature_key,
      teks: item.teks,
      tipe_input: item.tipe_input,
      opsi: item.opsi,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.feature_key.trim() || !form.teks.trim()) return;
    savePertanyaan(
      {
        jenis: form.jenis,
        urutan_fitur: Number(form.urutan_fitur) || 0,
        feature_key: form.feature_key.trim(),
        teks: form.teks.trim(),
        tipe_input: form.tipe_input,
        opsi: form.opsi.trim() || (form.tipe_input === 'angka' ? 'Input Angka' : '-'),
      },
      editingId
    );
    setShowForm(false);
    setEditingId(null);
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length < 2) return;

      const headers = lines[0].split(',').map((h) => h.trim());
      const rows = lines.slice(1).map((line) => line.split(',').map((v) => v.trim()));
      const targetCols = ['kualitas_sperma', 'pcos', 'label', 'target'];

      const generated: PertanyaanScreeningRecord[] = headers
        .filter((h) => !targetCols.includes(h.toLowerCase()))
        .map((header, idx) => {
          const colIndex = headers.indexOf(header);
          const uniqueValues = Array.from(
            new Set(rows.map((r) => r[colIndex]).filter(Boolean))
          );
          const isNumeric = uniqueValues.every((v) => !isNaN(Number(v)));

          return {
            id: `${Date.now()}-${idx}`,
            jenis: headers.some((h) => h.toLowerCase().includes('kista'))
              ? 'pcos'
              : 'kesuburan',
            urutan_fitur: idx,
            feature_key: header,
            teks: `Masukkan / pilih ${header.replace(/_/g, ' ')}`,
            tipe_input: isNumeric && uniqueValues.length > 5 ? 'angka' : 'pilihan',
            opsi:
              isNumeric && uniqueValues.length > 5
                ? 'Input Angka'
                : uniqueValues.slice(0, 5).join(', '),
          };
        });

      setPertanyaan(generated);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Pertanyaan Screening</h1>
          <p style={styles.subtitle}>
            Kelola pertanyaan &amp; urutan fitur model PCOS / Kesuburan (CRUD penuh + import CSV).
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button style={styles.primaryBtn} onClick={openCreate}>+ Tambah Pertanyaan</button>
          <label style={styles.secondaryBtn}>
            Import CSV
            <input type="file" accept=".csv" onChange={handleImportCSV} style={{ display: 'none' }} />
          </label>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['semua', 'pcos', 'kesuburan'] as const).map((j) => (
          <button
            key={j}
            onClick={() => setFilterJenis(j)}
            style={{ ...styles.filterBtn, ...(filterJenis === j ? styles.filterActive : {}) }}
          >
            {j === 'semua' ? 'Semua' : j === 'pcos' ? 'PCOS (SVM)' : 'Kesuburan (RF)'}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h3 style={{ margin: '0 0 8px', color: '#011837' }}>
            {editingId ? 'Edit Pertanyaan' : 'Tambah Pertanyaan'}
          </h3>
          <div style={styles.grid}>
            <select value={form.jenis} onChange={(e) => setForm({ ...form, jenis: e.target.value as JenisScreening })} style={styles.input}>
              <option value="pcos">PCOS (SVM)</option>
              <option value="kesuburan">Kesuburan (RF)</option>
            </select>
            <input type="number" min={0} placeholder="Urutan fitur" value={form.urutan_fitur} onChange={(e) => setForm({ ...form, urutan_fitur: Number(e.target.value) })} style={styles.input} />
            <input required placeholder="feature_key (mis: bmi)" value={form.feature_key} onChange={(e) => setForm({ ...form, feature_key: e.target.value })} style={styles.input} />
            <select value={form.tipe_input} onChange={(e) => setForm({ ...form, tipe_input: e.target.value as 'angka' | 'pilihan' })} style={styles.input}>
              <option value="pilihan">Pilihan</option>
              <option value="angka">Angka</option>
            </select>
          </div>
          <input required placeholder="Kalimat pertanyaan" value={form.teks} onChange={(e) => setForm({ ...form, teks: e.target.value })} style={styles.input} />
          <input placeholder="Opsi / nilai (mis: 0=Tidak, 1=Ya)" value={form.opsi} onChange={(e) => setForm({ ...form, opsi: e.target.value })} style={styles.input} />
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
              <th style={styles.th}>Jenis</th>
              <th style={styles.th}>Feature Key</th>
              <th style={styles.th}>Kalimat Pertanyaan</th>
              <th style={styles.th}>Tipe</th>
              <th style={styles.th}>Opsi</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={item.id} style={{ borderBottom: i === filtered.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, backgroundColor: item.jenis === 'pcos' ? '#fce4ec' : '#e0f2fe', color: item.jenis === 'pcos' ? '#dc2e68' : '#0369a1' }}>
                    {item.jenis.toUpperCase()} #{item.urutan_fitur}
                  </span>
                </td>
                <td style={{ ...styles.td, fontWeight: 700, color: '#011837', whiteSpace: 'nowrap' }}>{item.feature_key}</td>
                <td style={{ ...styles.td, color: '#475569' }}>{item.teks}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{item.tipe_input}</span>
                </td>
                <td style={{ ...styles.td, color: '#64748b' }}>{item.opsi}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={styles.btnEdit} onClick={() => openEdit(item)}>Edit</button>
                    <button
                      style={styles.btnHapus}
                      onClick={() => {
                        if (window.confirm(`Hapus pertanyaan "${item.feature_key}"?`)) {
                          deletePertanyaan(item.id);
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, flexWrap: 'wrap', gap: 16 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' },
  secondaryBtn: { backgroundColor: '#fff', color: '#011837', border: '1px solid #cbd5e1', padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'inline-block' },
  filterBtn: { padding: '7px 14px', borderRadius: 99, border: '1px solid #d7e0eb', backgroundColor: '#fff', color: '#475569', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' },
  filterActive: { backgroundColor: '#011837', color: '#fff', borderColor: '#011837' },
  formCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, border: '1px solid #f0e4e9', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 820 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '15px 16px', fontSize: 13, fontWeight: 600 },
  td: { padding: '14px 16px', fontSize: 13 },
  badge: { padding: '4px 10px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap' },
  btnEdit: { padding: '7px 11px', borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#1e293b', fontSize: 12, fontWeight: 600, cursor: 'pointer' },
  btnHapus: { padding: '7px 11px', borderRadius: 8, border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#dc2626', fontSize: 12, fontWeight: 700, cursor: 'pointer' },
};
