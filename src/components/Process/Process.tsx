const step1Items = [
  'Megnézzük a helyiség méretét és adottságait',
  'Meghatározzuk a megfelelő klíma teljesítményt',
  'Megtervezzük a beltéri és kültéri egység ideális helyét',
  'Ellenőrizzük a kondenzvíz elvezetést',
  'Megvizsgáljuk az elektromos csatlakozás lehetőségét',
  'Lemérjük a csővezeték hosszát',
  'Feltárjuk az esetleges plusz megoldásokat',
];

const petItems = [
  {
    title: 'Precizitás',
    desc: 'Óraműpontossággal szerelünk fel mindent, hogy a végeredmény hosszú évekig tökéletes legyen neked',
  },
  {
    title: 'Esztétika',
    desc: 'Letisztult, igényes megjelenést adunk, ezzel megőrizve otthonod egyensúlyát',
  },
  {
    title: 'Tisztaság',
    desc: 'Olyan tisztasággal távozunk, mintha ott sem jártunk volna',
  },
];

const step3Items = [
  'Beüzemeljük a rendszert, minden funkciót ellenőrzünk, és hasznos tippekkel látunk el, hogy ne érjen kellemetlen meglepetés',
  'Legalább 3 év teljeskörű garancia: Hivatalos számlát adunk, és teljes körű garanciát vállalunk a munkánkra és a készülékre legalább 3 évig',
  'Minőség biztosítási program: Leegyeztetünk egy lehetséges időpontot az eszköz első karbantartására, ezzel megőrizve a garanciát és a készülék élettartamát',
];

const Process: React.FC = () => (
  <section
    className="process section-darker"
    aria-labelledby="process-heading"
    id="folyamat"
  >
    <div className="container">
      <div className="process__header">
        <span className="process__eyebrow">
          Három lépésben: felmérés → telepítés → átadás
        </span>
        <h2 className="process__title" id="process-heading">
          Nézd meg,<br />hogyan dolgozunk!
        </h2>
        <p className="process__subtitle">
          Nem kell találgatnod, milyen klíma lenne ideális az otthonodba.
          Szakembereink ingyenesen kimennek hozzád, és minden részletet felmérnek
          a tökéletes megoldás érdekében.
        </p>
      </div>

      <div className="process__columns" role="list" aria-label="Munkavégzés lépései">

        {/* ── Step 1: Helyszíni Felmérés ── */}
        <article className="process-step" role="listitem" aria-labelledby="step1-title">
          <div className="process-step__number-row" aria-hidden="true">
            <span className="process-step__line" />
            <div className="process-step__num">1</div>
            <span className="process-step__line" />
          </div>

          <h3 className="process-step__heading" id="step1-title">Helyszíni Felmérés</h3>

          <ul
            className="process-step__list"
            aria-label="Helyszíni felmérés lépései"
          >
            {step1Items.map((item, i) => (
              <li key={i} className="process-step__list-item">
                <span className="process-step__check" aria-hidden="true">✓</span>
                <span className="process-step__list-text">{item}</span>
              </li>
            ))}
          </ul>

          <p className="process-step__after-label">A felmérés után</p>

          <div
            className="process-step__choices"
            role="group"
            aria-label="Felmérés utáni lehetőségek"
          >
            <div className="process-step__choice">
              ajánlunk 1 ideális klíma megoldást
            </div>
            <div className="process-step__choice process-step__choice--alt">
              küldünk 2–3 különböző ajánlatot
            </div>
          </div>

          <p className="process-step__footer-text">
            Így nyugodtan kiválaszthatod a legjobb<br />
            ár-érték arányú megoldást
          </p>
        </article>

        {/* ── Step 2: Klímatelepítés ── */}
        <article className="process-step" role="listitem" aria-labelledby="step2-title">
          <div className="process-step__number-row" aria-hidden="true">
            <span className="process-step__line" />
            <div className="process-step__num">2</div>
            <span className="process-step__line" />
          </div>

          <h3 className="process-step__heading" id="step2-title">Klímatelepítés</h3>
          <p className="process-step__pet-tag">P.E.T. -folyamat szerint</p>

          <p className="process-step__desc">
            Precíz szerelés, letisztult megjelenés és takarított helyszín —
            a P.E.T. három pillére.
          </p>

          <p className="process-step__highlight-note">
            Előzetes időpont-egyeztetést követően szerelőink pontosan megérkeznek a helyszínre,
            hogy neked ne kelljen tűkön ülve várakoznod!
          </p>

          <p className="process-step__process-label">Folyamatunkat 3 szó jellemzi</p>

          <ul
            className="process-step__pet-items"
            aria-label="P.E.T. folyamat értékei"
          >
            {petItems.map((item, i) => (
              <li key={i}>
                <h4 className="pet-item__title">{item.title}</h4>
                <p className="pet-item__desc">{item.desc}</p>
              </li>
            ))}
          </ul>

          <div
            className="process-step__duration"
            role="status"
            aria-label="Telepítés időtartama: mindössze 4–5 óra"
          >
            <span className="process-step__duration-label">Mindössze</span>
            <span className="process-step__duration-icon" aria-hidden="true">⏱</span>
            <div className="process-step__duration-time">
              <span className="process-step__duration-main">4–5 óra</span>
              <span className="process-step__duration-sub">leforgása alatt</span>
            </div>
          </div>
        </article>

        {/* ── Step 3: Üzembe Helyezés & Átadás ── */}
        <article className="process-step" role="listitem" aria-labelledby="step3-title">
          <div className="process-step__number-row" aria-hidden="true">
            <span className="process-step__line" />
            <div className="process-step__num">3</div>
            <span className="process-step__line" />
          </div>

          <h3 className="process-step__heading" id="step3-title">
            Üzembe Helyezés<br />& Átadás
          </h3>

          <ol
            className="process-step__numbered-list"
            aria-label="Üzembe helyezés lépései"
          >
            {step3Items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>

          <div className="process-step__cta-box">
            <p className="process-step__cta-text">
              Ne várd meg, amíg beköszönt a kánikula,<br />
              foglalj időpontot most egy kattintással!
            </p>
            <a
              href="#ajanlatkeres"
              className="btn btn-primary"
              aria-label="Ingyenes felmérés igénylése"
              style={{ width: '100%', maxWidth: 300, fontSize: '1.1rem' }}
            >
              Ingyenes felmérést kérek
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default Process;
