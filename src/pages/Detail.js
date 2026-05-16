import { JikanAPI } from '../api/jikan.js';
import { renderLoadingState, renderErrorState } from '../components/StateViews.js';

export async function renderDetailPage(container, id) {
    renderLoadingState(container);

    try {
        const response = await JikanAPI.getAnimeFull(id);
        const anime = response?.data;

        if (!anime) {
            throw new Error('Anime not found');
        }

        const imageUrl = anime.images?.webp?.large_image_url || anime.images?.jpg?.large_image_url || '';
        const title = anime.title_english || anime.title || 'Unknown Title';
        const score = anime.score ? anime.score.toFixed(1) : '—';
        const synopsis = anime.synopsis || 'No synopsis available.';
        
        const type = anime.type || 'Unknown';
        const episodes = anime.episodes || '?';
        const status = anime.status || 'Unknown Status';
        const aired = anime.aired?.string || 'Unknown dates';
        const rating = anime.rating || 'None';
        
        const studios = (anime.studios || []).map(s => s.name).join(', ') || 'Unknown Studio';
        const genres = (anime.genres || []).map(g => g.name).join(', ') || 'None';

        container.innerHTML = `
            <div class="anime-detail">
                <div class="detail-hero">
                    <div class="detail-poster-wrapper">
                        ${imageUrl ? `<img src="${imageUrl}" alt="${title}" class="detail-poster">` : `<div class="detail-placeholder"><i class="ti ti-photo"></i></div>`}
                    </div>
                    <div class="detail-main-info">
                        <h1>${title}</h1>
                        ${anime.title_japanese ? `<h2 class="detail-subtitle">${anime.title_japanese}</h2>` : ''}
                        
                        <div class="detail-badges">
                            <div class="badge score-badge">
                                <i class="ti ti-star"></i> ${score}
                            </div>
                            <div class="badge">${type}</div>
                            <div class="badge">${status}</div>
                            ${anime.rank ? `<div class="badge rank-badge">Rank #${anime.rank}</div>` : ''}
                        </div>

                        <p class="detail-synopsis">${synopsis}</p>
                        
                        <div class="detail-metadata">
                            <div class="meta-item">
                                <span class="meta-label">Episodes:</span>
                                <span>${episodes}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Aired:</span>
                                <span>${aired}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Studios:</span>
                                <span>${studios}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Genres:</span>
                                <span>${genres}</span>
                            </div>
                            <div class="meta-item">
                                <span class="meta-label">Rating:</span>
                                <span>${rating}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                ${anime.trailer?.embed_url ? `
                <div class="detail-section">
                    <h3>Trailer</h3>
                    <div class="trailer-container">
                        <iframe src="${anime.trailer.embed_url}" title="Trailer" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                </div>` : ''}
            </div>
        `;

    } catch (error) {
        renderErrorState(container, error, () => renderDetailPage(container, id));
    }
}

// Add styles
const style = document.createElement('style');
style.textContent = `
    .anime-detail {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-8);
        max-width: 1000px;
        margin: 0 auto;
    }

    .detail-hero {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-6);
    }
    
    @media (min-width: 768px) {
        .detail-hero {
            flex-direction: row;
            align-items: flex-start;
        }
    }

    .detail-poster-wrapper {
        flex-shrink: 0;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
        border-radius: var(--border-radius-lg);
        overflow: hidden;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        background-color: var(--color-bg-elevated);
    }
    
    .detail-poster {
        width: 100%;
        height: auto;
        display: block;
    }

    .detail-placeholder {
        width: 100%;
        aspect-ratio: 2/3;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 48px;
        color: var(--color-neutral-400);
    }

    .detail-main-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: var(--spacing-4);
    }

    .detail-main-info h1 {
        margin: 0;
        font-size: 28px;
    }

    .detail-subtitle {
        color: var(--color-text-secondary);
        font-weight: var(--font-weight-regular);
        margin-top: -12px;
        font-size: var(--font-size-h2);
    }

    .detail-badges {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-2);
    }

    .badge {
        background-color: var(--color-bg-elevated);
        color: var(--color-text-primary);
        padding: 4px 12px;
        border-radius: var(--border-radius-pill);
        font-size: var(--font-size-sm);
        font-weight: var(--font-weight-bold);
        border: 1px solid var(--color-border);
    }

    .score-badge {
        background-color: rgba(245, 158, 11, 0.1);
        color: var(--color-accent-600);
        border-color: rgba(245, 158, 11, 0.2);
        display: flex;
        align-items: center;
        gap: 4px;
    }

    :root[data-theme="dark"] .score-badge {
        color: var(--color-accent-500);
    }

    .rank-badge {
        background-color: rgba(139, 92, 246, 0.1);
        color: var(--color-primary-600);
        border-color: rgba(139, 92, 246, 0.2);
    }
    
    :root[data-theme="dark"] .rank-badge {
        color: var(--color-primary-500);
    }

    .detail-synopsis {
        line-height: 1.8;
        color: var(--color-text-secondary);
    }

    .detail-metadata {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: var(--spacing-3);
        background-color: var(--color-bg-surface);
        padding: var(--spacing-4);
        border-radius: var(--border-radius-lg);
        border: 1px solid var(--color-border);
    }

    .meta-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .meta-label {
        font-size: var(--font-size-xs);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--color-neutral-400);
        font-weight: var(--font-weight-bold);
    }

    .detail-section h3 {
        margin-bottom: var(--spacing-4);
        font-size: var(--font-size-h2);
    }

    .trailer-container {
        position: relative;
        padding-bottom: 56.25%; /* 16:9 */
        height: 0;
        overflow: hidden;
        max-width: 100%;
        background: #000;
        border-radius: var(--border-radius-lg);
    }

    .trailer-container iframe,
    .trailer-container object,
    .trailer-container embed {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
`;
document.head.appendChild(style);
