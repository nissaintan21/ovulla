import React, { useState } from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { KategoriKB } from '../../types/ovulla';

export default function AlatKB() {
  const { alatKb, addAlatKb, deleteAlatKb } = useOvullaStore();
  const [showForm, setShowForm] = useState(false);
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState<KategoriKB>('Hormonal');
  const [efektivitas, setEfektivitas] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) return;
    addAlatKb({
      kode: nama.trim().toLowerCase().replace(/\s+/g, '_'),
      nama: nama.trim(),
      kategori,
      efektivitas: efektivitas.trim() || '90% - 99%',
      deskripsi: `Informasi metode ${nama.trim()}.`,
      interval_hari: 30,
    });
    setNama('');
    setEfektivitas('');
    setShowForm(false);
  };

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Alat (KB)</h1>
          <p style={styles.subtitle}>
            Kelola master metode kontrasepsi (sinkron dengan Rekomendasi KB Bidan Mitra).
          </p>
        </div>
        <button style={styles.primaryBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Tutup Form' : '+ Tambah Alat KB'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} style={styles.formCard}>
          <input
            required
            placeholder="Nama alat KB"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            style={styles.input}
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value as KategoriKB)}
            style={styles.input}
          >
            <option value="Hormonal">Hormonal</option>
            <option value="Non-Hormonal">Non-Hormonal</option>
            <option value="Barier">Barier</option>
            <option value="Permanen">Permanen</option>
          </select>
          <input
            placeholder="Efektivitas (mis: 99%)"
            value={efektivitas}
            onChange={(e) => setEfektivitas(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.primaryBtn}>Simpan</button>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Nama Alat KB</th>
              <th style={styles.th}>Kategori</th>
              <th style={styles.th}>Efektivitas</th>
              <th style={styles.th}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {alatKb.map((item, i) => (
              <tr key={item.id} style={{ borderBottom: i === alatKb.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                <td style={{ ...styles.td, fontWeight: 600, color: '#011837' }}>{item.nama}</td>
                <td style={styles.td}>
                  <span style={styles.badge}>{item.kategori}</span>
                </td>
                <td style={{ ...styles.td, color: '#475569' }}>{item.efektivitas}</td>
                <td style={styles.td}>
                  <button style={styles.btnHapus} onClick={() => deleteAlatKb(item.id)}>
                    Hapus
                  </button>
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
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '11px 20px', borderRadius: 10, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' },
  formCard: { display: 'flex', flexWrap: 'wrap', gap: 10, backgroundColor: '#fff', padding: 16, borderRadius: 14, border: '1px solid #f0e4e9', marginBottom: 18 },
  input: { flex: 1, minWidth: 160, padding: '10px 12px', borderRadius: 9, border: '1px solid #d7e0eb', fontSize: 13.5 },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 16, overflowX: 'auto', border: '1px solid #f0e4e9' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 620 },
  theadRow: { backgroundColor: '#011837', color: '#fff' },
  th: { padding: '16px 22px', fontSize: 13, fontWeight: 600 },
  td: { padding: '16px 22px', fontSize: 13.5 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 700 },
  btnHapus: { padding: '8px 14px', borderRadius: 8, border: '1px solid #f7d6e0', backgroundColor: '#fff', color: '#dc2e68', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' },
};
