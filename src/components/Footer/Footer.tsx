const Footer: React.FC = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer__inner">
      <div className="footer__cols">
        {/* Céginformációk */}
        <nav aria-labelledby="footer-ceg">
          <h3 className="footer__col-title" id="footer-ceg">Céginformációk</h3>
          <span className="footer__col-text">Varró István EV</span>
          <address style={{ fontStyle: 'normal' }}>
            <span className="footer__col-text">Székhely:</span>
            <span className="footer__col-text">1083 Budapest,</span>
            <span className="footer__col-text">Szigony u. 13.</span>
          </address>
          <span className="footer__col-text">Adószám: 55554932-1-42</span>
          <span className="footer__col-text">Nyilvántartási szám: 55381831</span>
          <span className="footer__col-text">F-gáz azonosító: 100000041489</span>
        </nav>

        {/* Az oldalon */}
        <nav aria-labelledby="footer-oldalon">
          <h3 className="footer__col-title" id="footer-oldalon">Az oldalon</h3>
          <a href="#szolgaltatasok" className="footer__col-link">Szolgáltatások</a>
          <a href="#galeria" className="footer__col-link">Galéria</a>
          <a href="#folyamat" className="footer__col-link">Folyamat</a>
          <a href="#velemenyek" className="footer__col-link">Vélemények</a>
          <a href="#ajanlatkeres" className="footer__col-link">Ajánlatkérés</a>
        </nav>

        {/* Cikkek */}
        <nav aria-labelledby="footer-cikkek">
          <h3 className="footer__col-title" id="footer-cikkek">Cikkek</h3>
          <a href="/cikkek/kibírhatatan-hoseg" className="footer__col-link">Kibírhatatlan hőség</a>
          <a href="/cikkek/kellemetlen-szag" className="footer__col-link">Kellemetlen szag</a>
          <a href="/cikkek/karbantartas" className="footer__col-link">Karbantartás</a>
          <a href="/cikkek/klima-valasztas" className="footer__col-link">Klíma választás</a>
        </nav>

        {/* Jogi */}
        <nav aria-labelledby="footer-jogi">
          <h3 className="footer__col-title" id="footer-jogi">Jogi dokumentumok</h3>
          <a href="/adatkezelesi-tajekoztato" className="footer__col-link">
            Adatkezelési<br />Tájékoztató
          </a>
          <a href="/aszf" className="footer__col-link">ÁSZF</a>
        </nav>

        {/* Kapcsolat */}
        <nav aria-labelledby="footer-kapcsolat">
          <h3 className="footer__col-title" id="footer-kapcsolat">Kapcsolat</h3>
          <a
            href="mailto:info@nexusklima.hu"
            className="footer__col-link"
            aria-label="Email: info@nexusklima.hu"
          >
            info@nexusklima.hu
          </a>
          <a
            href="tel:+36702742138"
            className="footer__col-link"
            aria-label="Telefon: +36 70 274 2138"
          >
            +36 70 274 2138
          </a>
          <a href="#velemenyek" className="footer__col-link">Vélemények</a>
          <span className="footer__col-text">Nyitva:</span>
          <span className="footer__col-text">H-P: 09–17</span>
        </nav>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © 2026 Nexus Klíma. Minden jog fenntartva.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
