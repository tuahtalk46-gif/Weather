import { JikanAPI } from '../api/jikan.js';
import { createAnimeCard } from '../components/AnimeCard.js';
import { renderLoadingState, renderEmptyState, renderErrorState } from '../components/StateViews.js';

export function renderSearchPage(container) {
    container.innerHTML = `
        <div class="view-header text-center">
            <h1>Search Anime</h1>
            <p class="mt-4">Find your favorite shows</p>
        </div>
        <div class="search-container">
            <form id="search-form" class="search-form">
                <i class="ti ti-search search-icon"></i>
                <input type="text" id="search-input" placeholder="e.g. Cowboy Bebop, Naruto..." autocomplete="off">
                <button type="submit" class="search-button">Search</button>
            </form>
        </div>
        <div id="search-results" class="mt-8"></div>
    `;

    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const resultsContainer = document.getElementById('search-results');

    // Retrieve last search from session storage if we want, or just leave it empty
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if (!query) return;

        performSearch(query, resultsContainer);
    });

    // Check URL params for existing search
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get('q');
    if (initialQuery) {
        input.value = initialQuery;
        performSearch(initialQuery, resultsContainer);
    } else {
        renderEmptyState(resultsContainer, "Enter a title above to start searching.");
    }
}

async function performSearch(query, container) {
    renderLoadingState(container);
    
    // Update URL params without reloading
    const url = new URL(window.location);
    url.searchParams.set('q', query);
    window.history.replaceState({}, '', url);

    try {
        const data = await JikanAPI.searchAnime(query);
        
        if (!data || !data.data || data.data.length === 0) {
            renderEmptyState(container);
            return;
        }

        container.innerHTML = '<div class="anime-grid"></div>';
        const grid = container.querySelector('.anime-grid');
        
        data.data.forEach(anime => {
            grid.appendChild(createAnimeCard(anime));
        });
    } catch (error) {
        renderErrorState(container, error, () => performSearch(query, container));
    }
}

// Add styles
const style = document.createElement('style');
style.textContent = `
    .search-container {
        max-width: 600px;
        margin: 0 auto;
    }

    .search-form {
        display: flex;
        align-items: center;
        background: var(--color-bg-surface);
        border: 2px solid var(--color-border);
        border-radius: var(--border-radius-pill);
        padding: 4px;
        padding-left: var(--spacing-4);
        transition: border-color var(--duration-fast) var(--ease-out);
    }

    .search-form:focus-within {
        border-color: var(--color-primary-500);
    }

    .search-icon {
        font-size: 20px;
        color: var(--color-text-secondary);
        margin-right: var(--spacing-2);
    }

    .search-form input {
        flex: 1;
        border: none;
        background: none;
        outline: none;
        font-size: var(--font-size-base);
        color: var(--color-text-primary);
        font-family: inherit;
        width: 100%;
    }

    .search-button {
        background-color: var(--color-primary-500);
        color: #fff;
        font-weight: var(--font-weight-bold);
        padding: 10px 20px;
        border-radius: var(--border-radius-pill);
        transition: background-color var(--duration-fast) var(--ease-out);
    }

    .search-button:hover {
        background-color: var(--color-primary-600);
    }
`;
document.head.appendChild(style);
