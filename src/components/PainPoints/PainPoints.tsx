interface PainCard {
  id: number;
  title: string;
  img: string;
  alt: string;
  href: string;
}

const cards: PainCard[] = [
  {
    id: 1,
    title: 'Kibírhatatlan a hőség otthonodban?',
    img: '/images/kibirhatatlan.jpg',
    alt: 'Kibírhatatlan hőség egy lakásban',
    href: '#ajanlatkeres',
  },
  {
    id: 2,
    title: 'Rendszeresen tisztítod, mégis kellemetlen szag jön a készülékből?',
    img: '/images/rendszeresen.jpg',
    alt: 'Kellemetlen szag a klímából',
    href: '#ajanlatkeres',
  },
  {
    id: 3,
    title: 'Gyengül a teljesítmény, és egyre több áramot fogyaszt?',
    img: '/images/gyengul.jpg',
    alt: 'Gyenge klíma teljesítmény',
    href: '#ajanlatkeres',
  },
  {
    id: 4,
    title: 'Lecserélné a régi, elavult klímát egy újabbra?',
    img: '/images/lecserelne.jpg',
    alt: 'Régi klíma csere',
    href: '#ajanlatkeres',
  },
];

const PainPoints: React.FC = () => (
  <section
    className="pain-points"
    aria-labelledby="pain-heading"
    id="szolgaltatasok"
  >
    <div className="pain-points__heading-wrap">
      <span className="pain-points__eyebrow" aria-hidden="true">Ismerős valamelyik?</span>
      <h2 className="pain-points__title" id="pain-heading">
        Eleged van már, hogy...
      </h2>
    </div>

    <div
      className="pain-points__grid"
      role="list"
      aria-label="Megoldandó problémák"
    >
      {cards.map(card => (
        <a
          key={card.id}
          href={card.href}
          className="pain-card"
          role="listitem"
          aria-label={card.title}
        >
          <img
            src={card.img}
            alt={card.alt}
            className="pain-card__img"
            loading="lazy"
            onError={(e) => {
              const el = e.currentTarget;
              el.style.display = 'none';
              const parent = el.parentElement;
              if (parent) {
                parent.style.background = 'linear-gradient(135deg,#1a1a1a,#2a2a2a)';
              }
            }}
          />
          <div className="pain-card__overlay" aria-hidden="true" />
          <div className="pain-card__content">
            <h3 className="pain-card__title">{card.title}</h3>
          </div>
        </a>
      ))}
    </div>

    <div className="pain-points__cta-bar" role="complementary" aria-label="Cselekvésre hívás">
      <p className="pain-points__cta-text">
        Ha ezek közül akár egy is ismerős,<br />
        nem érdemes tovább várnod.
      </p>
      <a
        href="#ajanlatkeres"
        className="btn btn-primary"
        aria-label="Ingyenes felmérés igénylése"
      >
        Ingyenes felmérést kérek
      </a>
    </div>
  </section>
);

export default PainPoints;
