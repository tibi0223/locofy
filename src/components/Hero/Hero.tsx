const Hero: React.FC = () => (
  <section className="hero" aria-label="Főoldal fejléc">
    <div className="hero__bg" aria-hidden="true" />
    <div className="hero__bg-gradient" aria-hidden="true" />

    <div className="hero__content" id="main-content">
      <h1 className="hero__heading">
        Hűvös Otthon,{'\n'}
        Nyugodt{'\n'}
        Nyár
      </h1>

      <p className="hero__subtitle">
        Prémium klímatelepítés és karbantartás, kompromisszumok nélkül
        Budapesten és környékén.
      </p>

      <div className="hero__cta-group">
        <a
          href="#ajanlatkeres"
          className="btn btn-primary"
          aria-label="Ingyenes árajánlatkérés – kapcsolatfelvétel"
        >
          Ingyenes árajánlatkérés
        </a>

        <div className="hero__badge" aria-label="Ingyenes kiszállás biztosítva">
          <span className="hero__badge-icon" aria-hidden="true">✓</span>
          <span className="hero__badge-text">Ingyenes kiszállás</span>
        </div>

        <div className="hero__badge" aria-label="Rejtett költségek nélkül">
          <span className="hero__badge-icon" aria-hidden="true">✓</span>
          <span className="hero__badge-text">Rejtett költségek nélkül</span>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
