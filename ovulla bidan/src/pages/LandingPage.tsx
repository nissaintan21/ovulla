import React from 'react';
import { Activity, CalendarHeart, ShieldCheck, Heart, Stethoscope, ArrowRight, CheckCircle2, Sparkles, Home, LayoutGrid, Award, Info } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  const features = [
    {
      icon: <CalendarHeart size={28} />,
      title: 'Pemantauan Menstruasi',
      description:
        'Bantu memahami pola siklus menstruasi dan mencatat perubahan yang terjadi setiap bulan.',
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Pencegahan Kehamilan',
      description:
        'Dapatkan informasi edukatif untuk membantu memahami siklus reproduksi dan pilihan kontrasepsi.',
    },
    {
      icon: <Heart size={28} />,
      title: 'Perencanaan Kehamilan',
      description:
        'Kenali pola siklus tubuh sebagai salah satu informasi pendukung dalam merencanakan kehamilan.',
    },
  ];

  const advantages = [
    'Pemantauan siklus menstruasi secara praktis',
    'Informasi kesehatan reproduksi yang mudah dipahami',
    'Dilengkapi analisis berbasis teknologi',
    'Mendukung pemantauan bersama tenaga kesehatan',
  ];

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <a href="/" style={styles.logo}>
          <div style={styles.logoIcon}>
            <Activity size={23} color="#fff" />
          </div>
          <span>OVU<span style={{ color: '#131d32' }}>LLA</span></span>
        </a>

        <div style={styles.navLinks}>
          <a href="#beranda" style={styles.navLink}>Beranda</a>
          <a href="#fitur" style={styles.navLink}>Fitur</a>
          <a href="#keunggulan" style={styles.navLink}>Keunggulan</a>
          <a href="#tentang" style={styles.navLink}>Tentang Kami</a>
        </div>

        
        <div style={styles.navActions}>
          <button
            type="button"
            onClick={onLogin}
            style={{
              ...styles.loginButton,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            Masuk
          </button>

          <a href="/register" style={styles.registerButton}>
            Daftar
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="beranda" style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <Sparkles size={15} color="#dc2e68" />
            <span>Kenali Tubuhmu, Pahami Siklusmu</span>
          </div>

          <h1 style={styles.heroTitle}>
            Lebih Kenal Tubuh,
            <br />
            Lebih <span style={{ color: '#dc2e68' }}>Peduli Diri</span>
            <br />
            Bersama Ovulla.
          </h1>

          <p style={styles.heroDescription}>
            Ovulla hadir untuk membantu perempuan memahami pola siklus
            menstruasi, mendapatkan informasi kesehatan reproduksi, dan
            mendukung perencanaan kehamilan melalui teknologi.
          </p>

          <div style={styles.heroActions}>
            <a href="/register" style={styles.primaryButton}>
              Mulai Sekarang <ArrowRight size={18} />
            </a>
            <a href="#tentang" style={styles.secondaryButton}>
              Pelajari Lebih Lanjut
            </a>
          </div>

          <div style={styles.heroNote}>
            <CheckCircle2 size={17} color="#dc2e68" />
            <span>Informasi kesehatan reproduksi dalam satu platform.</span>
          </div>
        </div>

        <div style={styles.heroVisual}>
          <img
            src="/ovulla-hero.png"
            alt="Ilustrasi perempuan tersenyum dikelilingi bunga dan daun"
            style={styles.heroImage}
          />
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section id="fitur" style={styles.featureSection}>
        <div style={styles.sectionHeading}>
          <span style={styles.sectionLabel}>LAYANAN OVULLA</span>
          <h2 style={styles.sectionTitle}>
            Kenali Berbagai Fitur <span style={{ color: '#dc2e68' }}>Ovulla</span>
          </h2>
          <p style={styles.sectionDescription}>
            Berbagai fitur yang dirancang untuk mendukung pemahaman dan
            pemantauan kesehatan reproduksi perempuan.
          </p>
        </div>

        <div style={styles.featureGrid}>
          {features.map((feature, index) => (
            <div key={index} style={styles.featureCard}>
              <div style={styles.featureIcon}>{feature.icon}</div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDescription}>{feature.description}</p>
              <a href="/register" style={styles.featureLink}>
                Pelajari lebih lanjut <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ADVANTAGE SECTION */}
      <section id="keunggulan" style={styles.advantageSection}>
        <div style={styles.advantageVisual}>
          <div style={styles.advantageCard}>
            <div style={styles.advantageMainIcon}>
              <Stethoscope size={38} color="#dc2e68" />
            </div>
            <h3 style={styles.advantageCardTitle}>
              Kesehatan Reproduksi Lebih Terpantau
            </h3>
            <p style={styles.advantageCardText}>
              Kenali pola tubuh dan dapatkan informasi yang mendukung
              perjalanan kesehatan reproduksimu.
            </p>
            <div style={styles.advantageDecoration}>
              <Heart size={25} color="#dc2e68" fill="#fce4ec" />
              <Activity size={25} color="#dc2e68" />
              <CalendarHeart size={25} color="#dc2e68" />
            </div>
          </div>
        </div>

        <div style={styles.advantageContent}>
          <span style={styles.sectionLabel}>KENAPA OVULLA?</span>
          <h2 style={styles.advantageTitle}>
            Pendamping Digital untuk Memahami Kesehatan Reproduksi
          </h2>
          <p style={styles.advantageDescription}>
            Ovulla menggabungkan teknologi dan informasi kesehatan untuk
            membantu perempuan lebih memahami kondisi serta pola siklus
            reproduksinya.
          </p>

          <div style={styles.advantageList}>
            {advantages.map((item, index) => (
              <div key={index} style={styles.advantageItem}>
                <CheckCircle2 size={20} color="#dc2e68" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="tentang" style={styles.aboutSection}>
        <div style={styles.aboutContent}>
          <span style={styles.sectionLabel}>TENTANG OVULLA</span>
          <h2 style={styles.aboutTitle}>
            Apa Itu <span style={{ color: '#dc2e68' }}>Ovulla?</span>
          </h2>
          <p style={styles.aboutDescription}>
            Ovulla merupakan platform kesehatan reproduksi perempuan yang
            dikembangkan untuk membantu pengguna memahami pola siklus
            menstruasi, memperoleh informasi mengenai kesehatan reproduksi,
            serta mendukung perencanaan kehamilan.
          </p>
          <p style={styles.aboutDescription}>
            Dengan memanfaatkan teknologi dan analisis data, Ovulla berupaya
            menghadirkan pengalaman pemantauan yang lebih praktis, informatif,
            dan mudah digunakan.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerTop}>
          <div>
            <a href="/" style={styles.footerLogo}>
              <Activity size={23} color="#fff" />
              <span>OVU<span style={{ color: '#fff' }}>LLA</span></span>
            </a>
            <p style={styles.footerDescription}>
              Sahabat digital untuk memahami kesehatan reproduksi perempuan.
            </p>
          </div>

          <div style={styles.footerLinks}>
            <strong>Menu</strong>
            <span style={styles.footerText}><Home size={15} /> Beranda</span>
            <span style={styles.footerText}><LayoutGrid size={15} /> Fitur</span>
            <span style={styles.footerText}><Award size={15} /> Keunggulan</span>
            <span style={styles.footerText}><Info size={15} /> Tentang Kami</span>
          </div>
        </div>

        <div style={styles.footerBottom}>
          <div className="mx-auto max-w-6xl px-6 py-5 text-sm text-slate-300">
            © 2026 Ovulla. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    width: '100%',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
    color: '#131d32',
    backgroundColor: '#fff',
    overflowX: 'hidden',
  },

  navbar: {
    height: 76,
    padding: '0 7%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderBottom: '1px solid #f4e6ea',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    gap: 24,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    color: '#131d32',
    fontSize: 23,
    fontWeight: 900,
    textDecoration: 'none',
    letterSpacing: -1,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#dc2e68',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 34,
  },
  navLink: {
    textDecoration: 'none',
    color: '#475569',
    fontSize: 13,
    fontWeight: 600,
  },
  navActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
  },
  loginButton: {
    textDecoration: 'none',
    color: '#131d32',
    fontWeight: 700,
    fontSize: 13,
  },
  registerButton: {
    textDecoration: 'none',
    color: '#fff',
    backgroundColor: '#dc2e68',
    padding: '12px 20px',
    borderRadius: 9,
    fontWeight: 700,
    fontSize: 13,
  },

  hero: {
    padding: '85px 9%',
    minHeight: 510,
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    alignItems: 'center',
    gap: 40,
    background: '#fff7f9',
  },
  heroContent: {
    maxWidth: 570,
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '9px 14px',
    backgroundColor: '#fce4ec',
    borderRadius: 30,
    color: '#dc2e68',
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 23,
  },
  heroTitle: {
    fontSize: 'clamp(36px, 4.5vw, 58px)',
    lineHeight: 1.16,
    letterSpacing: -2,
    margin: '0 0 20px',
    fontWeight: 900,
  },
  heroDescription: {
    color: '#64748b',
    fontSize: 15,
    lineHeight: 1.9,
    marginBottom: 28,
    maxWidth: 530,
  },
  heroActions: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 15,
  },
  primaryButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: '15px 22px',
    borderRadius: 9,
    backgroundColor: '#dc2e68',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: 14,
  },
  secondaryButton: {
    padding: '14px 20px',
    border: '1px solid #e2e8f0',
    borderRadius: 9,
    color: '#131d32',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: 13,
  },
  heroNote: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    marginTop: 28,
    fontSize: 12,
    color: '#64748b',
  },
  heroVisual: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    width: '100%',
    maxWidth: 420,
    height: 'auto',
    display: 'block',
  },
  circleBackground: {
    width: 'min(390px, 100%)',
    aspectRatio: '1 / 1',
    borderRadius: '50%',
    backgroundColor: '#fce4ec',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroIllustration: {
    width: '75%',
    minHeight: 300,
    padding: '35px 25px',
    boxSizing: 'border-box',
    borderRadius: 24,
    backgroundColor: '#fff',
    boxShadow: '0 20px 55px rgba(19,29,50,0.10)',
    textAlign: 'center',
    position: 'relative',
  },
  illustrationIcon: {
    width: 95,
    height: 95,
    margin: '0 auto 15px',
    backgroundColor: '#fff1f5',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationTitle: {
    fontSize: 17,
    fontWeight: 800,
    margin: '0 0 8px',
  },
  illustrationText: {
    fontSize: 12,
    lineHeight: 1.6,
    color: '#94a3b8',
    margin: '0 0 20px',
  },
  miniCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    backgroundColor: '#fff6f8',
    borderRadius: 12,
    textAlign: 'left',
  },
  miniCardIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#fce4ec',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCardTitle: {
    fontSize: 12,
    color: '#131d32',
  },
  miniCardText: {
    fontSize: 11,
    color: '#94a3b8',
    margin: '4px 0 0',
  },
  decorativeCircle: {
    position: 'absolute',
    width: 35,
    height: 35,
    borderRadius: '50%',
    backgroundColor: '#dc2e68',
    top: -12,
    right: -12,
  },
  decorativeCircleTwo: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: '50%',
    backgroundColor: '#f4a8c0',
    bottom: 25,
    left: -10,
  },

  featureSection: {
    padding: '85px 8%',
    backgroundColor: '#fff',
  },
  sectionHeading: {
    textAlign: 'center',
    maxWidth: 650,
    margin: '0 auto 45px',
  },
  sectionLabel: {
    color: '#dc2e68',
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 1.5,
  },
  sectionTitle: {
    fontSize: 34,
    fontWeight: 900,
    letterSpacing: -1,
    margin: '13px 0',
  },
  sectionDescription: {
    color: '#64748b',
    fontSize: 14,
    lineHeight: 1.8,
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 22,
    maxWidth: 1100,
    margin: '0 auto',
  },
  featureCard: {
    padding: 30,
    borderRadius: 16,
    border: '1px solid #f4e6ea',
    backgroundColor: '#fff',
    boxShadow: '0 8px 25px rgba(19,29,50,0.035)',
  },
  featureIcon: {
    width: 58,
    height: 58,
    borderRadius: 14,
    backgroundColor: '#fce4ec',
    color: '#dc2e68',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 23,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: 800,
    margin: '0 0 12px',
  },
  featureDescription: {
    fontSize: 13,
    lineHeight: 1.8,
    color: '#64748b',
    minHeight: 95,
  },
  featureLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    color: '#dc2e68',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: 12,
    marginTop: 10,
  },

  advantageSection: {
    padding: '85px 9%',
    backgroundColor: '#fff7f9',
    display: 'grid',
    gridTemplateColumns: '0.9fr 1.1fr',
    alignItems: 'center',
    gap: 75,
  },
  advantageVisual: {
    display: 'flex',
    justifyContent: 'center',
  },
  advantageCard: {
    width: '100%',
    maxWidth: 380,
    padding: 35,
    boxSizing: 'border-box',
    backgroundColor: '#fff',
    borderRadius: 20,
    textAlign: 'center',
    boxShadow: '0 15px 45px rgba(19,29,50,0.07)',
  },
  advantageMainIcon: {
    width: 85,
    height: 85,
    margin: '0 auto 22px',
    borderRadius: 22,
    backgroundColor: '#fce4ec',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  advantageCardTitle: {
    fontSize: 20,
    lineHeight: 1.4,
    margin: '0 0 12px',
  },
  advantageCardText: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 1.8,
  },
  advantageDecoration: {
    display: 'flex',
    justifyContent: 'center',
    gap: 25,
    paddingTop: 20,
    marginTop: 20,
    borderTop: '1px solid #f1f5f9',
  },
  advantageContent: {
    maxWidth: 550,
  },
  advantageTitle: {
    fontSize: 34,
    lineHeight: 1.3,
    letterSpacing: -1,
    margin: '14px 0',
    fontWeight: 900,
  },
  advantageDescription: {
    fontSize: 14,
    lineHeight: 1.9,
    color: '#64748b',
    marginBottom: 25,
  },
  advantageList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 17,
  },
  advantageItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    fontSize: 13,
    fontWeight: 600,
    color: '#334155',
  },

  aboutSection: {
    padding: '85px 9%',
    textAlign: 'center',
    backgroundColor: '#fff',
  },
  aboutContent: {
    maxWidth: 800,
    margin: '0 auto',
  },
  aboutTitle: {
    fontSize: 36,
    fontWeight: 900,
    margin: '13px 0 20px',
  },
  aboutDescription: {
    fontSize: 14,
    lineHeight: 2,
    color: '#64748b',
    marginBottom: 14,
  },

  ctaSection: {
    padding: '65px 8%',
    textAlign: 'center',
    backgroundColor: '#131d32',
  },
  ctaTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 900,
    maxWidth: 700,
    lineHeight: 1.4,
    margin: '0 auto 13px',
  },
  ctaDescription: {
    color: '#cbd5e1',
    fontSize: 14,
    marginBottom: 28,
  },
  ctaButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: '14px 23px',
    borderRadius: 9,
    backgroundColor: '#dc2e68',
    color: '#fff',
    textDecoration: 'none',
    fontSize: 13,
    fontWeight: 700,
  },

  footer: {
    padding: '45px 9% 20px',
    backgroundColor: '#0d1525',
    color: '#fff',
  },
  footerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 35,
    paddingBottom: 35,
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    color: '#fff',
    fontSize: 22,
    fontWeight: 900,
    textDecoration: 'none',
  },
  footerDescription: {
    maxWidth: 300,
    fontSize: 12,
    lineHeight: 1.8,
    color: '#94a3b8',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: 13,
    fontSize: 12,
  },
  footerBottom: {
    borderTop: '1px solid #263247',
    paddingTop: 18,
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    color: '#94a3b8',
    fontSize: 11,
  },
};