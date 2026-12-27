import React from 'react';
import { useOvullaStore } from '../../context/OvullaStore';
import type { PertanyaanScreeningRecord } from '../../types/ovulla';

export default function Pertanyaan() {
  const { pertanyaan: items, setPertanyaan: setItems } = useOvullaStore();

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

      // Lewati kolom target terakhir (misal: kualitas_sperma)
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

      setItems(generated);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Pertanyaan</h1>
          <p style={styles.subtitle}>
            Otomatis dibuat dari kolom file CSV bersih. Admin tinggal merapikan kalimat pertanyaannya.
          </p>
        </div>

        <label style={styles.primaryBtn}>
          + Import dari CSV
          <input
            type="file"
            accept=".csv"
            onChange={handleImportCSV}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Kolom CSV (Feature Key)</th>
              <th style={styles.th}>Kalimat Pertanyaan</th>
              <th style={styles.th}>Tipe Input</th>
              <th style={styles.th}>Opsi / Nilai Unik</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ ...styles.td, textAlign: 'center', color: '#94a3b8', padding: 36 }}>
                  Belum ada data. Klik <b>+ Import dari CSV</b> untuk membaca file seperti <code>dataset_pria_bersih.csv</code>.
                </td>
              </tr>
            ) : (
              items.map((item, i) => (
                <tr key={item.id} style={{ borderBottom: i === items.length - 1 ? 'none' : '1px solid #f1f5f9' }}>
                  <td style={{ ...styles.td, fontWeight: 600, color: '#131d32' }}>{item.feature_key}</td>
                  <td style={{ ...styles.td, color: '#475569' }}>{item.teks}</td>
                  <td style={styles.td}>
                    <span style={styles.badge}>{item.tipe_input}</span>
                  </td>
                  <td style={{ ...styles.td, color: '#64748b' }}>{item.opsi}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#131d32' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  primaryBtn: { backgroundColor: '#dc2e68', color: '#fff', border: 'none', padding: '11px 20px', borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: 'pointer', display: 'inline-block' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid #f4e6ea' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  theadRow: { backgroundColor: '#131d32', color: '#fff' },
  th: { padding: '16px 22px', fontSize: 13, fontWeight: 600 },
  td: { padding: '18px 22px', fontSize: 13.5 },
  badge: { padding: '5px 12px', borderRadius: 99, backgroundColor: '#fce4ec', color: '#d82b68', fontSize: 12, fontWeight: 600 },
};