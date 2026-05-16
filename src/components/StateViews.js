export function renderLoadingState(container) {
    container.innerHTML = `
        <div class="state-view loading-state">
            <div class="spinner"></div>
            <p>Loading anime data...</p>
        </div>
    `;
}

export function renderEmptyState(container, message = "We couldn't find any anime matching your search.") {
    container.innerHTML = `
        <div class="state-view empty-state">
            <i class="ti ti-ghost"></i>
            <h2>Nothing found</h2>
            <p>${message}</p>
        </div>
    `;
}

export function renderErrorState(container, error, retryCallback) {
    container.innerHTML = `
        <div class="state-view error-state">
            <i class="ti ti-alert-circle"></i>
            <h2>Oops, something went wrong</h2>
            <p>${error?.message || 'Failed to load data.'}</p>
            <button class="retry-button">Try Again</button>
        </div>
    `;

    if (retryCallback) {
        container.querySelector('.retry-button').addEventListener('click', retryCallback);
    }
}

// Add styles
const style = document.createElement('style');
style.textContent = `
    .state-view {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: var(--spacing-8) var(--spacing-4);
        min-height: 300px;
        color: var(--color-text-secondary);
    }

    .state-view h2 {
        margin-top: var(--spacing-4);
        margin-bottom: var(--spacing-2);
        color: var(--color-text-primary);
    }

    .state-view i {
        font-size: 48px;
        color: var(--color-neutral-400);
        margin-bottom: var(--spacing-4);
    }

    .loading-state p {
        margin-top: var(--spacing-4);
    }

    .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--color-border);
        border-top-color: var(--color-primary-500);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .retry-button {
        margin-top: var(--spacing-6);
        background-color: var(--color-primary-500);
        color: #FFFFFF;
        padding: var(--spacing-2) var(--spacing-6);
        border-radius: var(--border-radius-md);
        font-weight: var(--font-weight-bold);
        font-size: var(--font-size-base);
        transition: background-color var(--duration-fast) var(--ease-out);
    }

    .retry-button:hover {
        background-color: var(--color-primary-600);
    }
`;
document.head.appendChild(style);
