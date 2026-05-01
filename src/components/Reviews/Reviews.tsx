import { useState, useCallback } from 'react';

interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: 'Kovács Péter',
    date: '2026. március',
    rating: 5,
    text: 'Remek csapat! Pontosan érkeztek, gyorsan és precízen dolgoztak. A szerelés után mindent kitakarítottak maguk után. Nagyon ajánlom!',
  },
  {
    id: 2,
    name: 'Nagy Anita',
    date: '2026. február',
    rating: 5,
    text: 'Ingyenes felmérés, pontos időpont, profi munkavégzés. A klíma tökéletesen működik. Legközelebb is hozzájuk fordulok.',
  },
  {
    id: 3,
    name: 'Tóth László',
    date: '2025. december',
    rating: 5,
    text: 'Elégedett vagyok a munkával. A srácok profi módon dolgoztak, és az ár-érték arány is kiváló volt.',
  },
  {
    id: 4,
    name: 'Varga Mónika',
    date: '2025. november',
    rating: 5,
    text: 'Gyors, megbízható, precíz. Nem hagytam semmi rendetlenséget maguk után. 3 éves garancia adja magát.',
  },
  {
    id: 5,
    name: 'Szabó Gábor',
    date: '2025. október',
    rating: 5,
    text: 'Kiváló minőségű munka. A rejtett csövezést kértem és tökéletesen megoldották. Mindenképpen ajánlom!',
  },
  {
    id: 6,
    name: 'Kiss Éva',
    date: '2025. szeptember',
    rating: 5,
    text: 'Nagyon elégedett vagyok. Pontosak, profik és kedvesek. A karbantartást is náluk csináltatom.',
  },
];

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <span style={{ color: filled ? '#F5B800' : '#444' }} aria-hidden="true">★</span>
);

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <article
    className="review-card"
    aria-label={`${review.name} véleménye – ${review.rating} csillag`}
  >
    <div className="review-card__header">
      <div className="review-card__author-info">
        <p className="review-card__name">{review.name}</p>
        <time className="review-card__date">{review.date}</time>
      </div>
      <div
        className="review-card__stars"
        role="img"
        aria-label={`${review.rating} csillag az 5-ből`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} filled={i < review.rating} />
        ))}
      </div>
    </div>
    <p className="review-card__text">{review.text}</p>
  </article>
);

const Reviews: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const visible = 3;
  const max = Math.max(0, reviews.length - visible);

  const prev = useCallback(() => setCurrent(c => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent(c => Math.min(max, c + 1)), [max]);

  const dots = Array.from({ length: max + 1 });

  return (
    <section
      className="reviews section-dark"
      aria-labelledby="reviews-heading"
      id="velemenyek"
    >
      <div className="container">
        <div className="reviews__header">
          <h2 className="reviews__title" id="reviews-heading">Mit mondanak rólunk?</h2>

          <div
            className="reviews__rating-badge"
            role="img"
            aria-label="Google értékelés: 5.0 csillag"
          >
            <svg
              className="reviews__rating-icon"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path d="M18.9 10.22c0-.67-.06-1.32-.17-1.94H10v3.67h5.01A4.27 4.27 0 0 1 13.14 14v2h2.93C17.8 14.52 18.9 12.56 18.9 10.22Z" fill="#4285F4"/>
              <path d="M10 19c2.43 0 4.47-.8 5.96-2.18l-2.93-2a5.68 5.68 0 0 1-3.03.82 5.62 5.62 0 0 1-5.27-3.87H1.71v2.06A8.99 8.99 0 0 0 10 19Z" fill="#34A853"/>
              <path d="M4.73 11.77A5.6 5.6 0 0 1 4.44 10c0-.62.11-1.22.29-1.77V6.17H1.71A9 9 0 0 0 1 10c0 1.47.35 2.85.71 4.06l3.02-2.29Z" fill="#FBBC05"/>
              <path d="M10 4.41c1.38 0 2.6.47 3.58 1.4l2.66-2.65C14.47 1.69 12.43.87 10 .87A9 9 0 0 0 1.71 6.17l3.02 2.06A5.62 5.62 0 0 1 10 4.41Z" fill="#EA4335"/>
            </svg>
            <span className="reviews__score">5.0</span>
            <span className="reviews__stars" aria-hidden="true">★★★★★</span>
          </div>
        </div>

        <div className="reviews__carousel-wrap">
          <div
            className="reviews__track"
            style={{ transform: `translateX(calc(-${current} * (380px + 24px)))` }}
            role="list"
            aria-label="Vásárlói vélemények"
          >
            {reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        <div className="reviews__controls" role="group" aria-label="Vélemények navigáció">
          <button
            className="reviews__ctrl-btn"
            onClick={prev}
            disabled={current === 0}
            aria-label="Előző vélemény"
          >
            ‹
          </button>
          <button
            className="reviews__ctrl-btn"
            onClick={next}
            disabled={current >= max}
            aria-label="Következő vélemény"
          >
            ›
          </button>
        </div>

        <div className="reviews__dots" role="tablist" aria-label="Vélemény oldal kiválasztása">
          {dots.map((_, i) => (
            <button
              key={i}
              role="tab"
              className={`reviews__dot${current === i ? ' active' : ''}`}
              aria-label={`${i + 1}. oldal`}
              aria-selected={current === i}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
