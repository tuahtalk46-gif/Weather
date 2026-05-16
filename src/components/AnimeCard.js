export function createAnimeCard(anime) {
    const card = document.createElement('a');
    card.href = `/anime/${anime.mal_id}`;
    card.className = 'anime-card';
    card.setAttribute('data-link', '');

    // Get best available image
    const imageUrl = anime.images?.webp?.image_url || anime.images?.jpg?.image_url || '';
    
    // Title fallback
    const title = anime.title_english || anime.title || 'Unknown Title';
    
    // Score handling
    const score = anime.score ? anime.score.toFixed(1) : '—';
    
    // Type and episodes
    const type = anime.type || 'Unknown';
    const eps = anime.episodes ? `${anime.episodes} eps` : '? eps';

    card.innerHTML = `
        <div class="anime-card-cover-wrapper">
            ${imageUrl ? `<img src="${imageUrl}" alt="${title}" class="anime-card-cover" loading="lazy">` : `<div class="anime-card-placeholder"><i class="ti ti-photo"></i></div>`}
            <div class="anime-card-score">
                <i class="ti ti-star"></i>
                <span>${score}</span>
            </div>
        </div>
        <div class="anime-card-info">
            <h3 class="anime-card-title" title="${title}">${title}</h3>
            <p class="anime-card-meta">${type} · ${eps}</p>
        </div>
    `;

    return card;
}

// Add styles
const style = document.createElement('style');
style.textContent = `
    .anime-card {
        display: flex;
        flex-direction: column;
        background: var(--color-bg-surface);
        border-radius: var(--border-radius-lg);
        overflow: hidden;
        text-decoration: none;
        color: inherit;
        transition: transform var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out);
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        border: 1px solid var(--color-border);
    }
    
    .anime-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        color: inherit;
    }

    .anime-card-cover-wrapper {
        position: relative;
        width: 100%;
        padding-top: 140%; /* ~2:3 aspect ratio */
        background-color: var(--color-bg-elevated);
        overflow: hidden;
    }

    .anime-card-cover {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .anime-card-placeholder {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--color-neutral-400);
        font-size: 32px;
    }

    .anime-card-score {
        position: absolute;
        bottom: var(--spacing-2);
        right: var(--spacing-2);
        background: rgba(26, 24, 48, 0.85);
        color: #FCD34D; /* Always use yellow star for visibility */
        padding: 4px 8px;
        border-radius: var(--border-radius-pill);
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-bold);
        backdrop-filter: blur(4px);
    }

    .anime-card-score i {
        font-size: 14px;
    }

    .anime-card-info {
        padding: var(--spacing-3);
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .anime-card-title {
        font-size: var(--font-size-base);
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .anime-card-meta {
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        margin: 0;
    }
`;
document.head.appendChild(style);
