import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
} from 'lucide-react';
import { useOvullaStore } from '../context/OvullaStore';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useOvullaStore();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!identifier.trim() || !password.trim()) {
      setError('Username / email dan kata sandi wajib diisi.');
      return;
    }

    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }

    setError('');
    const session = login(identifier, password);
    if (session.role === 'admin') {
      navigate('/admin', { replace: true });
    } else {
      navigate('/bidan', { replace: true });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.decorationOne} />
      <div style={styles.decorationTwo} />

      <div style={styles.wrapper}>
        <Link to="/" style={styles.backLink}>
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        <div style={styles.card}>
          <div style={styles.logo}>
            <img
              src="/ovulla-logo.png"
              alt="Logo Ovulla"
              style={styles.logoImg}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span>Ovulla</span>
            <Activity size={24} color="#dc2e68" />
          </div>

          <div style={styles.welcome}>Selamat Datang Kembali</div>
          <h1 style={styles.heading}>Masuk ke Portal</h1>
          <p style={styles.description}>
            Gunakan akun <b>Admin</b> atau akun <b>Bidan Mitra</b> untuk
            mengakses dashboard Ovulla.
          </p>

          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Username atau Email</label>
              <div style={styles.inputWrapper}>
                <UserRound size={18} color="#475569" />
                <input
                  type="text"
                  placeholder="contoh: ovulla atau bidan@email.com"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  style={styles.input}
                  autoComplete="username"
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Kata Sandi</label>
              <div style={styles.inputWrapper}>
                <LockKeyhole size={18} color="#475569" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                  aria-label={
                    showPassword
                      ? 'Sembunyikan kata sandi'
                      : 'Lihat kata sandi'
                  }
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={styles.options}>
              <label style={styles.remember}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Ingat saya
              </label>
            </div>

            {error && <p style={styles.error}>{error}</p>}

            <button type="submit" style={styles.submit}>
              Masuk ke Akun
            </button>
          </form>

          <div style={styles.hintBox}>
            <span>
              <strong>Info akses:</strong> Login dengan username{' '}
              <code>ovulla</code> &amp; sandi <code>12345678</code> akan masuk ke{' '}
              <b>Admin</b>. Selain itu akan masuk ke dashboard{' '}
              <b>Bidan Mitra</b>.
            </span>
          </div>

          <p style={styles.switchText}>
            Belum punya akun Bidan Mitra?{' '}
            <Link to="/register" style={styles.switchLink}>
              Daftar sekarang
            </Link>
          </p>
        </div>

        <p style={styles.footer}>
          Dengan masuk, Anda menyetujui Ketentuan Layanan &amp; Kebijakan
          Privasi Ovulla.
        </p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '32px 20px',
    background:
      'linear-gradient(135deg, #fff5f8 0%, #ffffff 55%, #eef5fc 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  decorationOne: {
    position: 'absolute',
    width: 320,
    height: 320,
    border: '2px solid rgba(220,46,104,0.09)',
    borderRadius: '50%',
    top: -140,
    right: -100,
  },
  decorationTwo: {
    position: 'absolute',
    width: 320,
    height: 320,
    border: '2px solid rgba(1,24,55,0.06)',
    borderRadius: '50%',
    bottom: -160,
    left: -120,
  },
  wrapper: {
    width: '100%',
    maxWidth: 460,
    position: 'relative',
    zIndex: 1,
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    color: '#011837',
    textDecoration: 'none',
    fontSize: 13,
    fontWeight: 700,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #f0e4e9',
    borderRadius: 24,
    padding: '34px 32px 28px',
    boxShadow: '0 18px 45px rgba(1,24,55,0.08)',
  },
  logo: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    fontSize: 28,
    fontWeight: 800,
    color: '#011837',
    marginBottom: 18,
  },
  logoImg: {
    width: 32,
    height: 32,
    objectFit: 'contain',
    borderRadius: 8,
  },
  welcome: {
    display: 'table',
    margin: '0 auto 12px',
    padding: '6px 14px',
    borderRadius: 999,
    backgroundColor: '#fce4ec',
    color: '#dc2e68',
    fontSize: 12,
    fontWeight: 700,
  },
  heading: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 800,
    color: '#011837',
    margin: '0 0 8px',
  },
  description: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 13.5,
    lineHeight: 1.65,
    margin: '0 0 24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 17,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 7,
  },
  label: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1e293b',
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    height: 46,
    padding: '0 14px',
    border: '1px solid #d7e0eb',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  input: {
    border: 'none',
    outline: 'none',
    width: '100%',
    fontSize: 14,
    color: '#011837',
    backgroundColor: 'transparent',
    minWidth: 0,
  },
  eyeButton: {
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    color: '#64748b',
    padding: 0,
  },
  options: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remember: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: '#475569',
    fontSize: 12.5,
    fontWeight: 600,
    cursor: 'pointer',
  },
  error: {
    color: '#dc2e68',
    fontSize: 12.5,
    fontWeight: 600,
    margin: '-4px 0 0',
  },
  submit: {
    height: 46,
    border: 'none',
    borderRadius: 999,
    backgroundColor: '#011837',
    color: '#fff',
    fontSize: 14.5,
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 2,
    boxShadow: '0 10px 22px rgba(1,24,55,0.18)',
  },
  hintBox: {
    marginTop: 18,
    padding: '12px 14px',
    borderRadius: 12,
    backgroundColor: '#f4f8fc',
    border: '1px solid #dce7f5',
    fontSize: 12,
    lineHeight: 1.6,
    color: '#334155',
  },
  switchText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#64748b',
    margin: '18px 0 0',
  },
  switchLink: {
    color: '#dc2e68',
    fontWeight: 700,
    textDecoration: 'none',
  },
  footer: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 12,
    marginTop: 18,
  },
};
