interface ServiceItem {
  id: number;
  icon: React.ReactNode;
  text: string;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="11" stroke="#D4AF37" strokeWidth="2" />
    <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const items: ServiceItem[] = [
  {
    id: 1,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Segítünk kiválasztani a megfelelő teljesítményű, fogyasztású és árú berendezést',
  },
  {
    id: 2,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Szakszerű kivitelezés, garanciával',
  },
  {
    id: 3,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Tiszta munkavégzés, fúrás utáni takarítással',
  },
  {
    id: 4,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Rejtett csövezés igény szerint',
  },
  {
    id: 5,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Akár 72 órás kivonulási idő szezonon kívül',
  },
  {
    id: 6,
    icon: <CheckIcon className="services__list-icon" />,
    text: 'Hivatalos garancia és számla',
  },
];

const Services: React.FC = () => (
  <section
    className="services section-darker"
    aria-labelledby="services-heading"
    id="rolunk"
  >
    <span className="services__bg-text" aria-hidden="true">KLÍMA</span>

    <div className="services__inner">
      <div className="services__text-col">
        <h2 className="services__heading" id="services-heading" style={{ color: 'white' }}>
          Professzionális<br />
          Klímaszerelés<br />
          <span style={{ color: '#D4AF37' }}>A-tól Z-ig</span>
        </h2>

        <ul className="services__list" aria-label="Szolgáltatásaink listája">
          {items.map(item => (
            <li key={item.id} className="services__list-item">
              {item.icon}
              <span className="services__list-text">{item.text}</span>
            </li>
          ))}
        </ul>

        <a
          href="#ajanlatkeres"
          className="btn btn-primary"
          aria-label="Ingyenes árajánlat kérése"
        >
          Árajánlatot kérek
        </a>
      </div>

      <div className="services__visual-col" aria-hidden="true">
        <img
          src="/images/tervezo.jpg"
          alt="Nexus Klíma szakszerű telepítés"
          className="services__visual-img"
          loading="lazy"
          onError={(e) => {
            const el = e.currentTarget;
            el.style.display = 'none';
          }}
        />
      </div>
    </div>
  </section>
);

export default Services;
