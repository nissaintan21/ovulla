import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ALAT_KB_DATA,
  BIDAN_DATA,
  CERITA_DATA,
  EDUKASI_BIDAN_DATA,
  FASE_SIKLUS_DATA,
  HASIL_SCREENING_DATA,
  KONSULTASI_DATA,
  MODES_DATA,
  PERTANYAAN_SCREENING_DATA,
  REKOMENDASI_KB_DATA,
  USERS_DATA,
} from '../data/mockData';
import type {
  AlatKBRecord,
  AppModeRecord,
  BidanRecord,
  CeritaRecord,
  EdukasiBidanRecord,
  FaseSiklusRecord,
  HasilScreeningRecord,
  KonsultasiRecord,
  PertanyaanScreeningRecord,
  RekomendasiKBRecord,
  UserRecord,
} from '../types/ovulla';

export interface AuthSession {
  role: 'admin' | 'bidan';
  username: string;
  nama: string;
  bidanId?: string;
}

interface RegisteredAccount {
  email: string;
  password: string;
  bidanId: string;
  nama: string;
}

interface PersistedState {
  users: UserRecord[];
  bidans: BidanRecord[];
  modes: AppModeRecord[];
  fases: FaseSiklusRecord[];
  alatKb: AlatKBRecord[];
  cerita: CeritaRecord[];
  pertanyaan: PertanyaanScreeningRecord[];
  hasilScreening: HasilScreeningRecord[];
  rekomendasiKb: RekomendasiKBRecord[];
  konsultasi: KonsultasiRecord[];
  edukasi: EdukasiBidanRecord[];
  accounts: RegisteredAccount[];
  session: AuthSession | null;
}

const STORAGE_KEY = 'ovulla_web_state_v1';

const defaultState: PersistedState = {
  users: USERS_DATA,
  bidans: BIDAN_DATA,
  modes: MODES_DATA,
  fases: FASE_SIKLUS_DATA,
  alatKb: ALAT_KB_DATA,
  cerita: CERITA_DATA,
  pertanyaan: PERTANYAAN_SCREENING_DATA,
  hasilScreening: HASIL_SCREENING_DATA,
  rekomendasiKb: REKOMENDASI_KB_DATA,
  konsultasi: KONSULTASI_DATA,
  edukasi: EDUKASI_BIDAN_DATA,
  accounts: [],
  session: null,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...defaultState,
      ...parsed,
    };
  } catch {
    return defaultState;
  }
}

interface OvullaStoreValue extends PersistedState {
  login: (identifier: string, password: string) => AuthSession;
  registerBidan: (payload: {
    nama: string;
    email: string;
    no_str: string;
    lokasi_praktik: string;
    password: string;
  }) => AuthSession;
  logout: () => void;
  toggleBidanStatus: (id: string) => void;
  toggleModeStatus: (id: string) => void;
  deleteAlatKb: (id: string) => void;
  addAlatKb: (item: Omit<AlatKBRecord, 'id'>) => void;
  deleteCerita: (id: string) => void;
  setPertanyaan: (items: PertanyaanScreeningRecord[]) => void;
  saveRekomendasiKb: (
    item: Omit<RekomendasiKBRecord, 'id'>,
    editingId?: string | null
  ) => void;
  deleteRekomendasiKb: (id: string) => void;
  saveEdukasi: (
    item: Omit<EdukasiBidanRecord, 'id'>,
    editingId?: string | null
  ) => void;
  deleteEdukasi: (id: string) => void;
}

const OvullaStoreContext = createContext<OvullaStoreValue | null>(null);

export function OvullaStoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika storage penuh / diblokir browser
    }
  }, [state]);

  const login = (identifier: string, password: string): AuthSession => {
    const trimmed = identifier.trim();
    const lower = trimmed.toLowerCase();

    // Aturan login: user `ovulla` & password `12345678` -> Dashboard Admin
    if (lower === 'ovulla' && password === '12345678') {
      const session: AuthSession = {
        role: 'admin',
        username: 'ovulla',
        nama: 'Administrator Ovulla',
      };
      setState((prev) => ({ ...prev, session }));
      return session;
    }

    // Selain itu -> Dashboard Bidan Mitra (cocokkan jika akun terdaftar / ada di master bidan)
    const matchedAccount = state.accounts.find(
      (a) => a.email.toLowerCase() === lower
    );
    const matchedBidan = state.bidans.find(
      (b) => b.email.toLowerCase() === lower
    );

    const displayName =
      matchedAccount?.nama ??
      matchedBidan?.nama ??
      (trimmed.includes('@') ? trimmed.split('@')[0] : trimmed);

    const session: AuthSession = {
      role: 'bidan',
      username: trimmed,
      nama: displayName || 'Bidan Mitra',
      bidanId: matchedAccount?.bidanId ?? matchedBidan?.id ?? 'bdn-001',
    };
    setState((prev) => ({ ...prev, session }));
    return session;
  };

  const registerBidan = (payload: {
    nama: string;
    email: string;
    no_str: string;
    lokasi_praktik: string;
    password: string;
  }): AuthSession => {
    const bidanId = `bdn-${Date.now()}`;
    const newBidan: BidanRecord = {
      id: bidanId,
      nama: payload.nama.trim(),
      email: payload.email.trim(),
      no_str: payload.no_str.trim(),
      lokasi_praktik: payload.lokasi_praktik.trim(),
      status: 'Menunggu',
    };
    const newAccount: RegisteredAccount = {
      email: payload.email.trim(),
      password: payload.password,
      bidanId,
      nama: newBidan.nama,
    };
    const session: AuthSession = {
      role: 'bidan',
      username: newBidan.email,
      nama: newBidan.nama,
      bidanId,
    };

    setState((prev) => ({
      ...prev,
      bidans: [newBidan, ...prev.bidans],
      accounts: [
        ...prev.accounts.filter(
          (a) => a.email.toLowerCase() !== newAccount.email.toLowerCase()
        ),
        newAccount,
      ],
      session,
    }));
    return session;
  };

  const logout = () => {
    setState((prev) => ({ ...prev, session: null }));
  };

  const toggleBidanStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      bidans: prev.bidans.map((b) =>
        b.id === id
          ? {
              ...b,
              status:
                b.status === 'Terverifikasi' ? 'Menunggu' : 'Terverifikasi',
            }
          : b
      ),
    }));
  };

  const toggleModeStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      modes: prev.modes.map((m) =>
        m.id === id ? { ...m, aktif: !m.aktif } : m
      ),
    }));
  };

  const deleteAlatKb = (id: string) => {
    setState((prev) => ({
      ...prev,
      alatKb: prev.alatKb.filter((item) => item.id !== id),
    }));
  };

  const addAlatKb = (item: Omit<AlatKBRecord, 'id'>) => {
    setState((prev) => ({
      ...prev,
      alatKb: [{ ...item, id: `kb-${Date.now()}` }, ...prev.alatKb],
    }));
  };

  const deleteCerita = (id: string) => {
    setState((prev) => ({
      ...prev,
      cerita: prev.cerita.filter((item) => item.id !== id),
    }));
  };

  const setPertanyaan = (items: PertanyaanScreeningRecord[]) => {
    setState((prev) => ({ ...prev, pertanyaan: items }));
  };

  const saveRekomendasiKb = (
    item: Omit<RekomendasiKBRecord, 'id'>,
    editingId?: string | null
  ) => {
    setState((prev) => ({
      ...prev,
      rekomendasiKb: editingId
        ? prev.rekomendasiKb.map((r) =>
            r.id === editingId ? { ...item, id: editingId } : r
          )
        : [{ ...item, id: `rkb-${Date.now()}` }, ...prev.rekomendasiKb],
    }));
  };

  const deleteRekomendasiKb = (id: string) => {
    setState((prev) => ({
      ...prev,
      rekomendasiKb: prev.rekomendasiKb.filter((r) => r.id !== id),
    }));
  };

  const saveEdukasi = (
    item: Omit<EdukasiBidanRecord, 'id'>,
    editingId?: string | null
  ) => {
    setState((prev) => ({
      ...prev,
      edukasi: editingId
        ? prev.edukasi.map((e) =>
            e.id === editingId ? { ...item, id: editingId } : e
          )
        : [{ ...item, id: `edu-${Date.now()}` }, ...prev.edukasi],
    }));
  };

  const deleteEdukasi = (id: string) => {
    setState((prev) => ({
      ...prev,
      edukasi: prev.edukasi.filter((e) => e.id !== id),
    }));
  };

  return (
    <OvullaStoreContext.Provider
      value={{
        ...state,
        login,
        registerBidan,
        logout,
        toggleBidanStatus,
        toggleModeStatus,
        deleteAlatKb,
        addAlatKb,
        deleteCerita,
        setPertanyaan,
        saveRekomendasiKb,
        deleteRekomendasiKb,
        saveEdukasi,
        deleteEdukasi,
      }}
    >
      {children}
    </OvullaStoreContext.Provider>
  );
}

export function useOvullaStore() {
  const ctx = useContext(OvullaStoreContext);
  if (!ctx) {
    throw new Error('useOvullaStore harus digunakan di dalam OvullaStoreProvider.');
  }
  return ctx;
}
