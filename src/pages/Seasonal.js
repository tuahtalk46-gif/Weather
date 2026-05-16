import { JikanAPI } from '../api/jikan.js';
import { createAnimeCard } from '../components/AnimeCard.js';
import { renderLoadingState, renderErrorState, renderEmptyState } from '../components/StateViews.js';

export async function renderSeasonalPage(container) {
    container.innerHTML = `
        <div class="view-header">
            <h1>Currently Airing</h1>
            <p class="mt-4">See what's popular this season</p>
        </div>
        <div id="seasonal-content"></div>
    `;

    const contentContainer = container.querySelector('#seasonal-content');
    renderLoadingState(contentContainer);

    try {
        const response = await JikanAPI.getSeasonal();
        const data = response?.data;

        if (!data || data.length === 0) {
            renderEmptyState(contentContainer, "No seasonal anime found.");
            return;
        }

        contentContainer.innerHTML = '<div class="anime-grid"></div>';
        const grid = contentContainer.querySelector('.anime-grid');
        
        data.forEach(anime => {
            grid.appendChild(createAnimeCard(anime));
        });

    } catch (error) {
        renderErrorState(contentContainer, error, () => renderSeasonalPage(container));
    }
}
