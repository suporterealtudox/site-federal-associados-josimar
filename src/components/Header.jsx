import { useState, useEffect } from 'react';

const SIGNUP_URL = 'https://federalassociados.com.br/pbi/cadastro/56905';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Planos', href: '#planos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Ganhos', href: '#ganhos' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Cadastro', href: '#cadastro' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#inicio" className="header__logo" onClick={closeMenu}>
            <span className="header__logo-icon">F</span>
            <div>
              <span className="header__logo-name">Federal</span>
              <span className="header__logo-sub">Associados</span>
            </div>
          </a>

          <nav className="header__nav">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="header__nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm">
              Quero me associar
            </a>
            <button
              className={`header__burger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Abrir menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && <div className="header__overlay" onClick={closeMenu} />}

      <nav className={`header__mobile-nav ${menuOpen ? 'open' : ''}`}>
        <div className="header__mobile-nav-inner">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="header__mobile-link" onClick={closeMenu}>
              {l.label}
            </a>
          ))}
          <a
            href={SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-full mt-16"
            onClick={closeMenu}
          >
            Quero me associar
          </a>
        </div>
      </nav>

      <style>{`
        .header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--header-h);
          transition: background var(--transition), box-shadow var(--transition);
          background: rgba(10,22,40,.82);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .header--scrolled {
          background: rgba(10,22,40,.97);
          box-shadow: 0 2px 24px rgba(0,0,0,.25);
        }
        .header__inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .header__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .header__logo-icon {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-weight: 900; font-size: 1.2rem; color: var(--navy);
          flex-shrink: 0;
        }
        .header__logo-name {
          display: block;
          font-size: 1rem; font-weight: 800;
          color: var(--white);
          line-height: 1.1;
          letter-spacing: -.01em;
        }
        .header__logo-sub {
          display: block;
          font-size: .65rem; font-weight: 500;
          color: var(--gold);
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .header__nav {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .header__nav-link {
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          font-size: .85rem;
          font-weight: 500;
          color: rgba(255,255,255,.8);
          transition: color var(--transition), background var(--transition);
          white-space: nowrap;
        }
        .header__nav-link:hover {
          color: var(--white);
          background: rgba(255,255,255,.08);
        }
        .header__actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .header__burger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 36px; height: 36px;
          padding: 6px;
          border-radius: var(--radius-sm);
        }
        .header__burger span {
          display: block;
          height: 2px;
          background: var(--white);
          border-radius: 2px;
          transition: all var(--transition);
          transform-origin: center;
        }
        .header__burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .header__burger.open span:nth-child(2) { opacity: 0; }
        .header__burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
        .header__overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.5);
          z-index: 998;
        }
        .header__mobile-nav {
          position: fixed;
          top: 0; right: 0;
          width: min(320px, 90vw);
          height: 100vh;
          background: var(--navy);
          z-index: 999;
          transform: translateX(100%);
          transition: transform var(--transition-md);
          overflow-y: auto;
          border-left: 1px solid rgba(255,255,255,.08);
        }
        .header__mobile-nav.open { transform: translateX(0); }
        .header__mobile-nav-inner {
          padding: 96px 24px 32px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .header__mobile-link {
          display: block;
          padding: 14px 16px;
          font-size: 1rem; font-weight: 500;
          color: rgba(255,255,255,.85);
          border-radius: var(--radius);
          transition: all var(--transition);
          border-bottom: 1px solid rgba(255,255,255,.05);
        }
        .header__mobile-link:hover { background: rgba(255,255,255,.07); color: var(--white); }
        @media (max-width: 1024px) {
          .header__nav { display: none; }
          .header__burger { display: flex; }
        }
        @media (max-width: 640px) {
          .header__actions .btn-gold { display: none; }
        }
      `}</style>
    </>
  );
}
