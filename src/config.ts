export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    title: string;
    price: string;
    location: string;
    rooms: string;
    livingArea: string; // usually in m²
    amenities: string[];
    agentName: string;
    description: string;
    images: string[];
    scrapedAt: string;
}

export const SELECTORS = {
    // Search lists
    LISTING_LINK: 'a.listing-link, a[href*="/en/flat/"], a[href*="/de/flat/"], a[href*="/fr/flat/"]',
    PAGINATION_NEXT: 'a.pagination-next, button:has-text("Load more"), button:has-text("Mehr laden")',

    // Detail pages
    DETAIL_TITLE: 'h1',
    DETAIL_PRICE: '.price-display, [data-test="price"]',
    DETAIL_LOCATION: '.location-display, [data-test="address"]',
    
    // Core attributes often in a grid or list
    DETAIL_ROOMS: '[data-test="rooms"], li:has-text("rooms"), li:has-text("Zimmer")',
    DETAIL_LIVING_AREA: '[data-test="living-area"], li:has-text("m²")',
    
    // Amenities
    DETAIL_AMENITIES: '.amenities-list li, .features li',
    
    // Agent
    DETAIL_AGENT_NAME: '.agent-name, [data-test="contact-name"]',
    
    DETAIL_DESC: '.description-text, [data-test="description"]',
    DETAIL_IMAGES: '.gallery img, .carousel img'
};

export const CONFIG = {
    MAX_RETRIES: 4, 
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3, 
};
