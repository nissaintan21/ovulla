export type ModeKode = 'menstruasi' | 'promil' | 'kontrasepsi';
export type PolaSiklus = 'Teratur' | 'Tidak Teratur';
export type StatusUser = 'Aktif' | 'Tidak Aktif';
export type StatusBidan = 'Terverifikasi' | 'Menunggu';
export type KategoriKB = 'Hormonal' | 'Non-Hormonal' | 'Barier' | 'Permanen';
export type StatusRekomendasiKB = 'Diberikan' | 'Menunggu';
export type StatusKonsultasi = 'Selesai' | 'Menunggu' | 'Dibatalkan';
export type JenisScreening = 'pcos' | 'kesuburan';
export type TingkatRisiko = 'rendah' | 'sedang' | 'tinggi';

export const MODE_LABELS: Record<ModeKode, string> = {
  menstruasi: 'Menstruasi',
  promil: 'Promil',
  kontrasepsi: 'Kontrasepsi',
};

export interface UserRecord {
  id: string;
  nama: string;
  email: string;
  no_telepon: string;
  tanggal_lahir: string;
  usia: number;
  mode_aktif: ModeKode;
  panjang_siklus: number;
  durasi_haid: number;
  tanggal_haid_terakhir: string;
  pola_siklus: PolaSiklus;
  status: StatusUser;
  konsultasi_terakhir: string;
  bidan_id: string | null;
  notifikasi_aktif: boolean;
}

export interface BidanRecord {
  id: string;
  nama: string;
  email: string;
  no_str: string;
  lokasi_praktik: string;
  status: StatusBidan;
}

export interface AlatKBRecord {
  id: string;
  kode: string;
  nama: string;
  kategori: KategoriKB;
  efektivitas: string;
  deskripsi: string;
  interval_hari: number;
}

export interface RekomendasiKBRecord {
  id: string;
  user_id: string;
  pasien_nama: string;
  bidan_id: string;
  alat_kb_id: string;
  metode_kb: string;
  kategori: KategoriKB;
  deskripsi: string;
  catatan_bidan: string;
  tanggal_iso: string;
  tanggal_label: string;
  status: StatusRekomendasiKB;
}

export interface KonsultasiRecord {
  id: string;
  user_id: string;
  pasien_nama: string;
  bidan_id: string;
  nama_bidan: string;
  tanggal_iso: string;
  tanggal_label: string;
  waktu: string;
  topik: string;
  status: StatusKonsultasi;
  catatan: string;
}

export interface EdukasiBidanRecord {
  id: string;
  user_id: string;
  pasien_nama: string;
  bidan_id: string;
  judul: string;
  kategori: string;
  isi: string;
  tanggal_iso: string;
  tanggal_label: string;
}
