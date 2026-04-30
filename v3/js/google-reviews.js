// Google Reviews Live API Integration
const GOOGLE_API_KEY = 'AIzaSyA6O4pDsA_TSH_ZR0tTDw0N1I5WCuzd5ao';
const PLACE_ID = 'ChIJY7R4sP3XQUcRzGfW2k7tC4k';

async function fetchGoogleReviews() {
    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=rating,reviews&key=${GOOGLE_API_KEY}`
        );
        const data = await response.json();
        if (data.status === 'OK' && data.result) {
            return {
                rating: data.result.rating,
                totalReviews: data.result.user_ratings_total,
                reviews: data.result.reviews || []
            };
        }
        throw new Error('API response not OK');
    } catch (error) {
        console.error('Error fetching Google reviews:', error);
        return null;
    }
}

function generateStars(rating) {
    const full = Math.floor(rating);
    let stars = '★'.repeat(full);
    if (rating % 1 >= 0.5 && full < 5) stars += '☆';
    while (stars.length < 5) stars += '☆';
    return stars;
}

async function updateGoogleReviews() {
    const reviewsData = await fetchGoogleReviews();
    if (reviewsData) {
        const ratingEl = document.querySelector('.reviews__rating');
        const starsEl  = document.querySelector('.reviews__stars');
        if (ratingEl) ratingEl.textContent = reviewsData.rating.toFixed(1);
        if (starsEl)  starsEl.textContent  = generateStars(reviewsData.rating);
        updateReviewCards(reviewsData.reviews);
    }
}

function updateReviewCards(reviews) {
    const carousel = document.getElementById('reviewsCarousel');
    if (!carousel || !reviews.length) return;
    const latest = reviews.slice(0, 3);
    carousel.innerHTML = latest.map(r => `
        <div class="reviews__card">
            <div class="reviews__card-top">
                <div class="reviews__avatar">${r.author_name.charAt(0).toUpperCase()}</div>
                <div class="reviews__info">
                    <span class="reviews__name">${r.author_name}</span>
                    <span class="reviews__stars-row">${generateStars(r.rating)}</span>
                </div>
            </div>
            <p class="reviews__text">"${r.text}"</p>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    updateGoogleReviews();
    setInterval(updateGoogleReviews, 3600000);
});

window.updateGoogleReviewsManually = updateGoogleReviews;
