const BASE_URL = 'https://api.jikan.moe/v4';

// Simple queue-based rate limiter (60 req/min, 3 req/sec)
class RateLimiter {
    constructor() {
        this.queue = [];
        this.isProcessing = false;
        this.minDelay = 340; // ~3 requests per second
    }

    async enqueue(fn) {
        return new Promise((resolve, reject) => {
            this.queue.push({ fn, resolve, reject });
            if (!this.isProcessing) {
                this.process();
            }
        });
    }

    async process() {
        if (this.queue.length === 0) {
            this.isProcessing = false;
            return;
        }

        this.isProcessing = true;
        const { fn, resolve, reject } = this.queue.shift();

        try {
            const result = await fn();
            resolve(result);
        } catch (error) {
            reject(error);
        }

        setTimeout(() => this.process(), this.minDelay);
    }
}

const apiLimiter = new RateLimiter();

async function fetchJikan(endpoint) {
    return apiLimiter.enqueue(async () => {
        try {
            const response = await fetch(`${BASE_URL}${endpoint}`);
            
            if (response.status === 429) {
                // Rate limited, wait 1 second and retry once
                await new Promise(r => setTimeout(r, 1000));
                const retryResponse = await fetch(`${BASE_URL}${endpoint}`);
                if (!retryResponse.ok) throw new Error(`HTTP ${retryResponse.status}`);
                return await retryResponse.json();
            }

            if (!response.ok) {
                if (response.status === 404) {
                    return null; // Handle 404 as 'not found' state
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Jikan API Error:', error);
            throw error;
        }
    });
}

export const JikanAPI = {
    searchAnime: async (query, page = 1) => {
        const urlParams = new URLSearchParams({
            q: query,
            sfw: 'true',
            page: page.toString()
        });
        return fetchJikan(`/anime?${urlParams}`);
    },

    getAnimeFull: async (id) => {
        return fetchJikan(`/anime/${id}/full`);
    },

    getSeasonal: async (page = 1) => {
        return fetchJikan(`/seasons/now?page=${page}`);
    },

    getTopAnime: async (page = 1) => {
        return fetchJikan(`/top/anime?page=${page}`);
    }
};
