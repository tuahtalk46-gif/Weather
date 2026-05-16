import { JikanAPI } from '../api/jikan.js';
import { createAnimeCard } from '../components/AnimeCard.js';
import { renderLoadingState, renderErrorState, renderEmptyState } from '../components/StateViews.js';

export async function renderTopPage(container) {
    container.innerHTML = `
        <div class="view-header">
            <h1>Top Ranked Anime</h1>
            <p class="mt-4">The highest rated anime of all time</p>
        </div>
        <div id="top-content"></div>
    `;

    const contentContainer = container.querySelector('#top-content');
    renderLoadingState(contentContainer);

    try {
        const response = await JikanAPI.getTopAnime();
        const data = response?.data;

        if (!data || data.length === 0) {
            renderEmptyState(contentContainer, "No top anime found.");
            return;
        }

        contentContainer.innerHTML = '<div class="anime-grid"></div>';
        const grid = contentContainer.querySelector('.anime-grid');
        
        data.forEach(anime => {
            grid.appendChild(createAnimeCard(anime));
        });

    } catch (error) {
        renderErrorState(contentContainer, error, () => renderTopPage(container));
    }
}
