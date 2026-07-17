import { PlaywrightCrawler } from 'crawlee';
import { Actor } from 'apify';
import { ScraperInput, CONFIG, SELECTORS } from './config.js';
import { handleDetailPage } from './handlers/detailHandler.js';

export async function createCrawler(input: ScraperInput) {
    const state = { extractedCount: 0 };
    
    const { chromium } = await import('playwright');
    
    return new PlaywrightCrawler({
        proxyConfiguration: await Actor.createProxyConfiguration(
            input.proxyConfiguration || { useApifyProxy: true }
        ),
        
        maxConcurrency: CONFIG.MAX_CONCURRENCY,
        maxRequestRetries: CONFIG.MAX_RETRIES,
        requestHandlerTimeoutSecs: CONFIG.REQUEST_TIMEOUT / 1000,
        
        browserPoolOptions: {
            useFingerprints: true,
        },
        
        launchContext: {
            launcher: chromium,
            launchOptions: {
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-blink-features=AutomationControlled',
                ],
            },
        },

        requestHandler: async (context: any) => {
            const { request, page, log, enqueueLinks } = context;
            
            if (input.maxItems && state.extractedCount >= input.maxItems) {
                log.info('Max items reached, skipping request.');
                return;
            }

            log.info(`Processing: ${request.url}`);

            if (request.userData.label === 'DETAIL') {
                await handleDetailPage(context, input, state);
            } else {
                // Handle search page
                log.info(`Parsing Flatfox search page: ${request.url}`);
                
                try {
                    await page.waitForLoadState('networkidle', { timeout: 15000 });
                } catch (e) {
                    log.warning('Network idle timeout on list page.');
                }
                
                // Enqueue property detail pages
                const enqueued = await enqueueLinks({
                    selector: SELECTORS.LISTING_LINK,
                    label: 'DETAIL',
                    baseUrl: new URL(request.url).origin,
                    globs: ['**/flat/**']
                });
                
                log.info(`Enqueued ${enqueued.processedRequests.length} properties from search page.`);

                // Pagination logic
                if (!input.maxItems || state.extractedCount + enqueued.processedRequests.length < input.maxItems) {
                    try {
                        const nextUrl = await page.evaluate((selector: string) => {
                            const btn = document.querySelector(selector);
                            return btn ? (btn as HTMLAnchorElement).href : null;
                        }, SELECTORS.PAGINATION_NEXT);
                        
                        if (nextUrl) {
                            log.info(`Enqueuing next directory page: ${nextUrl}`);
                            await enqueueLinks({
                                urls: [nextUrl],
                                label: 'SEARCH'
                            });
                        }
                    } catch (e) {
                        log.warning('Could not process pagination.');
                    }
                }
            }
        },

        failedRequestHandler: async ({ request, log }: any, error: any) => {
            log.error(`Request failed completely: ${request.url}`, {
                error: error.message,
            });
        },
    });
}
