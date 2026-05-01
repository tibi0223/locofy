import { useState, useEffect, useCallback } from 'react';

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const closeMobile = () => setMobileOpen(false);

  const navLinks = [
    { label: 'Szolgáltatások', href: '#szolgaltatasok' },
    { label: 'Folyamat',       href: '#folyamat' },
    { label: 'Vélemények',     href: '#velemenyek' },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        Ugrás a tartalomra
      </a>

      <header
        className="header"
        role="banner"
        style={{ background: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.90)' }}
      >
        <div className="header__inner">
          {/* Logo */}
          <a href="/" className="header__logo" aria-label="Nexus Klíma – Főoldal">
            <img
              src="/images/logo.png"
              alt="Nexus Klíma logó"
              className="header__logo-img"
              width="76"
              height="44"
            />
          </a>

          {/* Desktop navigation */}
          <nav className="header__nav" aria-label="Fő navigáció">
            {navLinks.map(({ label, href }) => (
              <a key={href} href={href} className="header__nav-link">
                {label}
              </a>
            ))}

            <a
              href="tel:+36702742138"
              className="header__phone"
              aria-label="Telefonszám: +36 70 274 2138"
            >
              <svg className="header__phone-icon" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M13 10.33v1.75A1.17 1.17 0 0 1 11.72 13a11.56 11.56 0 0 1-5.04-1.79 11.4 11.4 0 0 1-3.5-3.5 11.56 11.56 0 0 1-1.79-5.07A1.17 1.17 0 0 1 2.56 1.5h1.75a1.17 1.17 0 0 1 1.17 1.01c.07.55.2 1.09.39 1.62a1.17 1.17 0 0 1-.26 1.23L4.9 6.07a9.34 9.34 0 0 0 3.5 3.5l.71-.71a1.17 1.17 0 0 1 1.23-.26c.53.18 1.07.31 1.62.39A1.17 1.17 0 0 1 13 10.33Z"
                  stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
              +36 70 274 2138
            </a>

            <a href="#ajanlatkeres" className="header__nav-link header__nav-link--gold">
              Ajánlatkérés
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="header__mobile-toggle"
            aria-label="Navigáció megnyitása"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(prev => !prev)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>

        {/* Mobile nav */}
        <nav
          id="mobile-nav"
          className={`header__mobile-nav${mobileOpen ? ' is-open' : ''}`}
          aria-label="Mobil navigáció"
        >
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="header__nav-link" onClick={closeMobile}>
              {label}
            </a>
          ))}
          <a href="tel:+36702742138" className="header__phone" onClick={closeMobile}>
            +36 70 274 2138
          </a>
          <a href="#ajanlatkeres" className="header__nav-link header__nav-link--gold" onClick={closeMobile}>
            Ajánlatkérés
          </a>
        </nav>
      </header>
    </>
  );
};

export default Header;
