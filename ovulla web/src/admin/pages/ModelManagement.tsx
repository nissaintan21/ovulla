import React, { useState } from 'react';
import { CheckCircle2, Cpu, UploadCloud, AlertCircle } from 'lucide-react';
import {
  FERTILITY_FEATURE_KEYS,
  MODEL_PATHS,
  PCOS_FEATURE_KEYS,
  loadModel,
  prediksiOvulla,
} from '../../services/mlServices';

const installedModels = [
  {
    id: 'pcos',
    name: 'Screening Risiko PCOS',
    file: 'model_ovulla_svm_linear.onnx',
    path: MODEL_PATHS.pcos,
    algo: 'Linear SVM (84 support vectors)',
    features: PCOS_FEATURE_KEYS,
    dummyInput: [1, 2, 0, 1, 22.4],
  },
  {
    id: 'kesuburan',
    name: 'Screening Kesuburan / Sperma',
    file: 'model_fertility_rf.onnx',
    path: MODEL_PATHS.kesuburan,
    algo: 'Random Forest (200 trees)',
    features: FERTILITY_FEATURE_KEYS,
    dummyInput: [28, 22.8, 3, 7.5, 0, 0, 2],
  },
];

export function TestUploadOnnx() {
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const tempUrl = URL.createObjectURL(file);
      const session = await loadModel(tempUrl);
      const expected = file.name.toLowerCase().includes('fertility')
        ? [28, 22.8, 3, 7.5, 0, 0, 2]
        : [1, 2, 0, 1, 22.4];

      const hasilTest = await prediksiOvulla(expected, tempUrl);
      setIsError(false);
      setStatus(
        `Model valid (${file.name})! Input: ${session.inputNames.join(', ')} · Hasil test dummy: ${hasilTest}`
      );
      URL.revokeObjectURL(tempUrl);
    } catch (err) {
      console.error(err);
      setIsError(true);
      setStatus('File .onnx tidak valid atau jumlah fitur tidak sesuai.');
    }
  };

  return (
    <div style={{ maxWidth: 1050 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={styles.title}>Model ML</h1>
        <p style={styles.subtitle}>
          Kelola dan uji file model ONNX yang tertanam di Web Admin &amp; Flutter APK.
        </p>
      </div>

      <div style={styles.grid}>
        {installedModels.map((model) => (
          <div key={model.id} style={styles.card}>
            <div style={styles.cardTop}>
              <div style={styles.iconBox}>
                <Cpu size={20} color="#dc2e68" />
              </div>
              <span style={styles.badge}>Tertanam di APK</span>
            </div>

            <h3 style={styles.cardTitle}>{model.name}</h3>
            <code style={styles.code}>{model.file}</code>
            <p style={styles.meta}>{model.algo}</p>

            <div style={styles.featureBox}>
              <div style={styles.featureLabel}>
                Urutan Fitur ({model.features.length})
              </div>
              <div style={styles.featureChips}>
                {model.features.map((key, idx) => (
                  <span key={key} style={styles.chip}>
                    {idx}. {key}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.uploadCard}>
        <div style={styles.uploadHeader}>
          <UploadCloud size={22} color="#dc2e68" />
          <div>
            <h3 style={styles.uploadTitle}>Uji File .onnx Baru</h3>
            <p style={styles.uploadSubtitle}>
              Pilih file model ONNX dari komputer untuk memvalidasi input dan prediksi dummy.
            </p>
          </div>
        </div>

        <label style={styles.uploadBtn}>
          Pilih File .onnx
          <input
            type="file"
            accept=".onnx"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>

        {status && (
          <div
            style={{
              ...styles.statusBox,
              backgroundColor: isError ? '#fef2f2' : '#f0fdf4',
              borderColor: isError ? '#fecaca' : '#bbf7d0',
              color: isError ? '#b91c1c' : '#15803d',
            }}
          >
            {isError ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
            <span>{status}</span>
          </div>
        )}
      </div>

      <div style={styles.noteCard}>
        <AlertCircle size={18} color="#011837" style={{ flexShrink: 0, marginTop: 2 }} />
        <p style={styles.noteText}>
          <strong>Catatan StandardScaler:</strong> Kedua model ONNX dilatih pada data
          yang sudah di-normalisasi tanpa node scaler di dalamnya. Setelah nilai{' '}
          <code>mean_</code> dan <code>scale_</code> dari Colab tersedia, isi di{' '}
          <code>ovulla apk/lib/core/ml/ovulla_ml_service.dart</code> (lalu set{' '}
          <code>isConfigured = true</code>) agar prediksi ONNX berjalan penuh.
        </p>
      </div>
    </div>
  );
}

export default TestUploadOnnx;

const styles: Record<string, React.CSSProperties> = {
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#011837' },
  subtitle: { margin: '6px 0 0 0', fontSize: 13.5, color: '#64748b' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 18,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    border: '1px solid #f0e4e9',
    boxShadow: '0 4px 16px rgba(1,24,55,0.03)',
  },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#fce4ec',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    padding: '5px 12px',
    borderRadius: 99,
    backgroundColor: '#dcfce7',
    color: '#15803d',
    fontSize: 11.5,
    fontWeight: 700,
  },
  cardTitle: { margin: '0 0 6px', fontSize: 17, fontWeight: 800, color: '#011837' },
  code: { fontSize: 12, color: '#dc2e68', fontWeight: 700 },
  meta: { fontSize: 12.5, color: '#64748b', margin: '6px 0 14px' },
  featureBox: {
    backgroundColor: '#f4f8fc',
    borderRadius: 12,
    padding: 12,
  },
  featureLabel: { fontSize: 11.5, fontWeight: 700, color: '#011837', marginBottom: 8 },
  featureChips: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  chip: {
    padding: '4px 9px',
    borderRadius: 8,
    backgroundColor: '#fff',
    border: '1px solid #dce6f2',
    fontSize: 11.5,
    color: '#334155',
    fontWeight: 600,
  },
  uploadCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    border: '1px solid #f0e4e9',
    marginBottom: 18,
  },
  uploadHeader: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
  uploadTitle: { margin: 0, fontSize: 16, fontWeight: 700, color: '#011837' },
  uploadSubtitle: { margin: '3px 0 0', fontSize: 13, color: '#64748b' },
  uploadBtn: {
    display: 'inline-block',
    backgroundColor: '#dc2e68',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: 10,
    fontSize: 13.5,
    fontWeight: 700,
    cursor: 'pointer',
  },
  statusBox: {
    marginTop: 14,
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid',
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    fontSize: 13,
    fontWeight: 600,
  },
  noteCard: {
    display: 'flex',
    gap: 11,
    padding: '14px 18px',
    borderRadius: 14,
    backgroundColor: '#f4f8fc',
    border: '1px solid #dce7f5',
  },
  noteText: { margin: 0, fontSize: 12.5, lineHeight: 1.65, color: '#334155' },
};
