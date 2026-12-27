
import { useState } from 'react';
import { Activity, UserRound, LockKeyhole, Eye, EyeOff } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }

    setError('');

    // Sementara untuk simulasi frontend.
    // Nantinya bagian ini dihubungkan dengan API login.
    onLogin();
  };

  const styles: Record<string, React.CSSProperties> = {
    page: {
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '35px 20px',
      boxSizing: 'border-box',
      background: 'linear-gradient(135deg, #fff7f8 0%, #fde8ef 100%)',
      fontFamily: 'Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden',
    },
    decorationOne: {
      position: 'absolute',
      width: 300,
      height: 300,
      border: '2px solid rgba(220,46,104,0.10)',
      borderRadius: '50%',
      top: -130,
      right: -100,
    },
    decorationTwo: {
      position: 'absolute',
      width: 300,
      height: 300,
      border: '2px solid rgba(220,46,104,0.10)',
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
    card: {
      backgroundColor: '#fff',
      border: '1px solid #eee5e8',
      borderRadius: 18,
      padding: '34px 34px 30px',
      boxShadow: '0 12px 35px rgba(19,29,50,0.10)',
    },
    logo: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 7,
      fontSize: 31,
      fontWeight: 800,
      color: '#131d32',
      marginBottom: 22,
    },
    logoIcon: {
      width: 37,
      height: 37,
      borderRadius: 11,
      backgroundColor: '#dc2e68',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    welcome: {
      display: 'table',
      margin: '0 auto 13px',
      padding: '6px 13px',
      borderRadius: 20,
      backgroundColor: '#fce4ec',
      color: '#a52b55',
      fontSize: 12,
    },
    heading: {
      textAlign: 'center',
      fontSize: 34,
      fontWeight: 800,
      color: '#131d32',
      margin: '0 0 9px',
    },
    description: {
      textAlign: 'center',
      color: '#64748b',
      fontSize: 14,
      lineHeight: 1.6,
      margin: '0 0 29px',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: 19,
    },
    field: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    },
    label: {
      fontSize: 13,
      fontWeight: 600,
      color: '#253247',
    },
    inputWrapper: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      height: 44,
      padding: '0 13px',
      border: '1px solid #d5d9df',
      borderRadius: 9,
      backgroundColor: '#fff',
      boxSizing: 'border-box',
    },
    input: {
      border: 'none',
      outline: 'none',
      width: '100%',
      fontSize: 14,
      color: '#131d32',
      backgroundColor: 'transparent',
      minWidth: 0,
    },
    eyeButton: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      color: '#718096',
      padding: 0,
    },
    options: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 10,
      marginTop: 1,
    },
    remember: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      color: '#475569',
      fontSize: 12,
      cursor: 'pointer',
    },
    submit: {
      height: 43,
      border: 'none',
      borderRadius: 25,
      backgroundColor: '#142f50',
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer',
      marginTop: 2,
    },
    error: {
      color: '#dc2e68',
      fontSize: 12,
      margin: '-8px 0 0',
    },
    footer: {
      textAlign: 'center',
      color: '#64748b',
      fontSize: 12,
      marginTop: 22,
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.decorationOne} />
      <div style={styles.decorationTwo} />

      <div style={styles.wrapper}>
        <div style={styles.card}>
          <div style={styles.logo}>
            <span>Ovulla</span>
            <Activity size={27} color="#dc2e68" />
          </div>

          <div style={styles.welcome}>Selamat Datang Kembali</div>

          <h1 style={styles.heading}>Masuk ke Ovulla</h1>

          <p style={styles.description}>
            Akses pelacak siklus, konsultasi, dan panduan
            <br />
            kesehatanmu.
          </p>

          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Email</label>

              <div style={styles.inputWrapper}>
                <UserRound size={19} color="#475569" />

                <input
                  type="email"
                  placeholder="contoh: nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Kata Sandi</label>

              <div style={styles.inputWrapper}>
                <LockKeyhole size={19} color="#475569" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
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
        </div>

        <p style={styles.footer}>
          Dengan masuk, Anda menyetujui Ketentuan Layanan &amp; Kebijakan Privasi kami.
        </p>
      </div>
    </div>
  );
}
