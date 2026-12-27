import * as ort from 'onnxruntime-web';
import type { JenisScreening } from '../types/ovulla';

// Nama fitur & urutan yang sama dengan APK (ovulla apk/lib/core/ml/ovulla_ml_service.dart)
export const MODEL_PATHS: Record<JenisScreening, string> = {
  pcos: '/models/model_ovulla_svm_linear.onnx',
  kesuburan: '/models/model_fertility_rf.onnx',
};

export const PCOS_FEATURE_KEYS = [
  'kista_ovarium',
  'mood_swing_haid',
  'stres_mental',
  'insomnia',
  'bmi',
] as const;

export const FERTILITY_FEATURE_KEYS = [
  'usia_pria',
  'bmi_pria',
  'tingkat_stres',
  'kualitas_tidur',
  'pria_merokok',
  'pria_alkohol',
  'pria_olahraga',
] as const;

const sessions: Partial<Record<string, ort.InferenceSession>> = {};

// 1. Load model sekali saja per path
export async function loadModel(
  modelUrl: string = MODEL_PATHS.pcos
): Promise<ort.InferenceSession> {
  if (sessions[modelUrl]) return sessions[modelUrl]!;
  const created = await ort.InferenceSession.create(modelUrl);
  sessions[modelUrl] = created;
  return created;
}

// 2. Fungsi prediksi (kompatibel dengan ModelManagement.tsx)
export async function prediksiOvulla(
  inputFitur: number[],
  modelUrl: string = MODEL_PATHS.pcos
): Promise<number> {
  const activeSession = await loadModel(modelUrl);

  // Ubah array angka ke Float32Array dengan shape [1, jumlah_fitur]
  const inputTensor = new ort.Tensor(
    'float32',
    Float32Array.from(inputFitur),
    [1, inputFitur.length]
  );

  // Nama input default dari skl2onnx adalah 'float_input'
  const inputName = activeSession.inputNames[0];
  const results = await activeSession.run({ [inputName]: inputTensor });

  // Ambil output label
  const outputName = activeSession.outputNames[0];
  const outputData = results[outputName].data;

  return Number(outputData[0]);
}

export async function prediksiByFeatureMap(
  jenis: JenisScreening,
  inputs: Record<string, number>
): Promise<number> {
  const keys = jenis === 'pcos' ? PCOS_FEATURE_KEYS : FERTILITY_FEATURE_KEYS;
  const vector = keys.map((key) => inputs[key] ?? 0);
  return prediksiOvulla(vector, MODEL_PATHS[jenis]);
}
