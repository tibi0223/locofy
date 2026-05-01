interface PricingFeature {
  text: string;
}

interface PricingPlan {
  id: string;
  title: string;
  price: string;
  features: PricingFeature[];
  featured?: boolean;
  badge?: string;
}

const plans: PricingPlan[] = [
  {
    id: 'telepites',
    title: 'Klímatelepítés',
    price: '90 000 Ft + ÁFA',
    featured: true,
    badge: 'Legnépszerűbb',
    features: [
      { text: 'Beltéri egység szakszerű felszerelése' },
      { text: 'Kültéri egység elhelyezése és rögzítése' },
      { text: 'Falátfúrás a csővezeték számára' },
      { text: 'Hűtőköri csövek kiépítése ~3 méterig' },
      { text: 'Kondenzvíz elvezetés kialakítása' },
      { text: 'Minimum 3 év garancia az általunk felszerelt klímákra' },
    ],
  },
  {
    id: 'karbantartas',
    title: 'Éves karbantartás',
    price: '22 000 Ft + ÁFA',
    features: [
      { text: 'Teljes belső mosás: védőzsákos technológia' },
      { text: 'Magasnyomású tisztítás' },
      { text: 'Learakódott por és penész eltávolítás' },
      { text: 'Mélyreható gombatalanítás' },
      { text: 'Ventillátor-henger mosás a jobb működés érdekében' },
      { text: 'Garancia pecsét az általunk felszerelt klímákra' },
    ],
  },
  {
    id: 'alapTisztitas',
    title: 'Alap tisztítás',
    price: '15 000 Ft + ÁFA',
    features: [
      { text: 'Porszűrők és burkolat teljes fertőtlenítése' },
      { text: 'Hőcserélő lamellák alapos tisztítása' },
      { text: 'Antibakteriális védelem a gombák és baktériumok ellen' },
      { text: 'Kondenzvíz elvezető rendszer tisztítása' },
      { text: 'Klíma gáz nyomásának ellenőrzése' },
      { text: 'Teljesítmény mérés és dokumentálás' },
    ],
  },
];

const Pricing: React.FC = () => (
  <section
    className="pricing section-dark"
    aria-labelledby="pricing-heading"
    id="arak"
  >
    <div className="pricing__header container">
      <h2 className="pricing__title" id="pricing-heading">
        Szolgáltatásaink és Áraink
      </h2>
    </div>

    <div className="pricing__grid" role="list" aria-label="Árlista">
      {plans.map(plan => (
        <article
          key={plan.id}
          className={`pricing-card${plan.featured ? ' pricing-card--featured' : ''}`}
          role="listitem"
          aria-label={`${plan.title} csomag – ${plan.price}`}
        >
          {plan.badge && (
            <div className="pricing-card__badge" aria-label={`Kiemelt: ${plan.badge}`}>
              {plan.badge}
            </div>
          )}

          <div className="pricing-card__header">
            <h3 className="pricing-card__title">{plan.title}</h3>
          </div>

          <div className="pricing-card__body">
            <ul
              className="pricing-card__list"
              aria-label={`${plan.title} – beleértett szolgáltatások`}
            >
              {plan.features.map((feat, i) => (
                <li key={i} className="pricing-card__list-item">
                  <span className="pricing-card__check" aria-hidden="true">✓</span>
                  <span className="pricing-card__list-text">{feat.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pricing-card__footer">
            <p className="pricing-card__price" aria-label={`Ár: ${plan.price}`}>
              {plan.price}
            </p>
            <a
              href="#ajanlatkeres"
              className="btn btn-primary pricing-card__cta"
              aria-label={`${plan.title} csomag – Érdekel`}
            >
              Érdekel
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Pricing;
