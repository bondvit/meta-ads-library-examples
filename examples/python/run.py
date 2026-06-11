"""
meta-ads-library-scraper — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/meta-ads-library-scraper
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {   'searchTerms': ['nike'],
    'countries': ['US'],
    'adType': 'all',
    'activeStatus': 'all',
    'mediaType': 'all',
    'matchType': 'broad',
    'maxResults': 100,
    'pageSize': 25,
    'proxyConfiguration': {'useApifyProxy': False}}

run = client.actor("bovi/meta-ads-library-scraper").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
