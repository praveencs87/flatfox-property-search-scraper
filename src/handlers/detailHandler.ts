import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting Flatfox property from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const title = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const price = await page.locator(SELECTORS.DETAIL_PRICE).first().textContent().catch(() => '') || '';
    
    let location = await page.locator(SELECTORS.DETAIL_LOCATION).first().textContent().catch(() => '') || '';
    location = location.replace(/\s+/g, ' ').trim();

    let rooms = await page.locator(SELECTORS.DETAIL_ROOMS).first().textContent().catch(() => '') || '';
    rooms = rooms.replace(/[^0-9.]/g, '').trim();

    let livingArea = await page.locator(SELECTORS.DETAIL_LIVING_AREA).first().textContent().catch(() => '') || '';
    livingArea = livingArea.replace(/[^0-9.]/g, '').trim();

    const agentName = await page.locator(SELECTORS.DETAIL_AGENT_NAME).first().textContent().catch(() => '') || '';
    
    const description = await page.locator(SELECTORS.DETAIL_DESC).first().textContent().catch(() => '') || '';
    
    const amenitiesRaw = await page.locator(SELECTORS.DETAIL_AMENITIES).allInnerTexts().catch(() => []);
    const amenities = amenitiesRaw.map((a: string) => a.trim()).filter(Boolean);

    const imagesRaw = await page.locator(SELECTORS.DETAIL_IMAGES).all().catch(() => []);
    const images: string[] = [];
    for (const img of imagesRaw) {
        const src = await img.getAttribute('src').catch(() => null);
        if (src) images.push(src);
    }

    const data: OutputData = {
        url: request.url,
        title: title.replace(/\s+/g, ' ').trim(),
        price: price.replace(/\s+/g, ' ').trim(),
        location,
        rooms,
        livingArea,
        amenities,
        agentName: agentName.replace(/\s+/g, ' ').trim(),
        description: description.trim(),
        images: [...new Set(images)],
        scrapedAt: new Date().toISOString(),
    };

    if (data.title) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'property-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.title} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
