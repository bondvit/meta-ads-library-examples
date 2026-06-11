/**
 * meta-ads-library-scraper — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/meta-ads-library-scraper
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "searchTerms": [
        "nike"
    ],
    "countries": [
        "US"
    ],
    "adType": "all",
    "activeStatus": "all",
    "mediaType": "all",
    "matchType": "broad",
    "maxResults": 100,
    "pageSize": 25,
    "proxyConfiguration": {
        "useApifyProxy": false
    }
};

const run = await client.actor('bovi/meta-ads-library-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
