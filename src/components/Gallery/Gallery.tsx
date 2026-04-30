interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  label: string;
  tall?: boolean;
}

const images: GalleryImage[] = [
  {
    id: 1,
    src: '/images/ref1.png',
    alt: 'Esztétikus csövezés és falba süllyesztés – Nexus Klíma',
    label: 'Esztétikus csövezés és falba süllyesztés',
    tall: true,
  },
  {
    id: 2,
    src: '/images/ref2.png',
    alt: 'Kültéri egység szakszerű telepítése – Nexus Klíma',
    label: 'Kültéri egység szakszerű telepítése',
  },
  {
    id: 3,
    src: '/images/ref3.jpg',
    alt: 'Tiszta, pormentes beltéri szerelés – Nexus Klíma',
    label: 'Tiszta, pormentes beltéri szerelés',
  },
  {
    id: 4,
    src: '/images/ref4.png',
    alt: 'Több gépes multi rendszerek kiépítése – Nexus Klíma',
    label: 'Több gépes (Multi) rendszerek kiépítése',
  },
];

const Gallery: React.FC = () => (
  <section
    className="gallery section-dark"
    aria-labelledby="gallery-heading"
  >
    <div className="gallery__header">
      <span className="gallery__eyebrow" id="gallery-heading">Valós munkák</span>
      <p className="gallery__subtitle">
        Nálunk így néz ki a precíz csövezés, a kültéri elhelyezés és
        a több beltéri egység egy rendszerben.
      </p>
    </div>

    <div
      className="gallery__grid"
      role="list"
      aria-label="Elvégzett munkák fotógalériája"
    >
      {images.map(img => (
        <div
          key={img.id}
          className={`gallery__item${img.tall ? ' gallery__item--tall' : ''}`}
          role="listitem"
        >
          <img
            src={img.src}
            alt={img.alt}
            className="gallery__item-img"
            loading="lazy"
            onError={(e) => {
              const el = e.currentTarget;
              el.style.display = 'none';
              const parent = el.parentElement;
              if (parent) {
                parent.style.background = 'linear-gradient(135deg,#1e1e1e,#2d2d2d)';
                parent.style.minHeight = '280px';
              }
            }}
          />
          <div className="gallery__item-overlay" aria-hidden="true" />
          <p className="gallery__item-label">{img.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Gallery;
