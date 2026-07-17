# Flatfox Property Search Scraper

**Scrape Flatfox.ch to extract structured Swiss real estate property data, pricing metrics, amenities, and agent contact details.**

The Flatfox Property Search Scraper is a premium data extraction tool engineered for real estate investors, property management firms, and market analysts targeting the Swiss housing ecosystem.

## What can this Crawler do?

- ✅ **Property Details** - Extract titles, precise locations, room counts, and living area square footage.
- ✅ **Pricing Data** - Capture rental and purchase prices for market benchmarking.
- ✅ **Agent Information** - Isolate the listing agent's name for direct outreach and lead generation.
- ✅ **Media & Features** - Pull all unique property image URLs and unstructured amenity lists.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape Flatfox.ch?

Flatfox is a leading digital real estate platform in Switzerland. Scraping this site provides extremely valuable structured data for:

- 🎯 **Investment Analysis** - Track price-per-square-meter trends across different Swiss cantons and cities.
- 📅 **Agent Lead Generation** - Identify active listing agents for B2B outreach and software sales.
- 📊 **Property Management** - Monitor competitor listings, amenities, and pricing strategies in real-time.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to Property | "https://flatfox.ch/en/flat/..." |
| **title** | Listing Title | "Beautiful 3.5 room apartment in Zurich" |
| **price** | Asking Price | "CHF 2,500" |
| **location** | Full Address | "Bahnhofstrasse 1, 8001 Zürich" |
| **rooms** | Room Count | "3.5" |
| **livingArea**| Square Meters | "85" |
| **agentName** | Listing Agent | "Müller Immobilien" |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide Flatfox.ch search URLs (e.g. `https://flatfox.ch/en/search/?offer_type=RENT`).
3. **Configure options** - Set the maximum number of properties to extract.
4. **Proxy Settings** - **Crucial:** Real estate portals aggressively block datacenter IPs. **Apify Switzerland or EU Residential proxies are highly recommended.**
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model reflecting the extremely high value of Swiss real estate data:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$4.00 per 1,000 properties** extracted.

## Is it legal?

Yes, scraping publicly available real estate listings is standard practice. Ensure you respect the site's concurrency limits and use residential proxies to avoid IP blocks.

---

**License**: Apache-2.0 | **Version**: 1.0
