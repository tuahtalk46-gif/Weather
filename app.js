// Simple Client-Side Router
import { renderSearchPage } from './src/pages/Search.js';
import { renderTopPage } from './src/pages/Top.js';
import { renderSeasonalPage } from './src/pages/Seasonal.js';
import { renderDetailPage } from './src/pages/Detail.js';

const routes = {
    '/': renderSearchPage,
    '/search': renderSearchPage,
    '/top': renderTopPage,
    '/seasonal': renderSeasonalPage,
};

const appRoot = document.getElementById('app-root');

function navigateTo(url) {
    history.pushState(null, null, url);
    router();
}

function router() {
    // Basic path resolution
    const path = window.location.pathname;
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === path || (path === '/' && link.getAttribute('href') === '/search')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Check for detail page route /anime/{id}
    const animeDetailMatch = path.match(/^\/anime\/(\d+)$/);
    if (animeDetailMatch) {
        const id = animeDetailMatch[1];
        renderDetailPage(appRoot, id);
        return;
    }

    // Default route rendering
    const renderFunc = routes[path] || renderSearchPage;
    renderFunc(appRoot);
}

// Event Listeners
window.addEventListener('popstate', router);

document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', e => {
        if (e.target.matches('[data-link]') || e.target.closest('[data-link]')) {
            e.preventDefault();
            const link = e.target.matches('[data-link]') ? e.target : e.target.closest('[data-link]');
            navigateTo(link.href);
        }
    });

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;

    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', newTheme);
        themeToggle.innerHTML = newTheme === 'dark' ? '<i class="ti ti-sun"></i>' : '<i class="ti ti-moon"></i>';
    });

    router();
});
