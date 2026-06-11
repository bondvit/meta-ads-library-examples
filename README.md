# Meta Ads Library — examples

Runnable examples for the **[Meta Ad Library Spy — Winning & Scaled Facebook Ads | $4/1K](https://apify.com/bovi/meta-ads-library-scraper)** on Apify.

Find competitors' WINNING ads, not just ads: is_scaled flags creatives Meta runs in 3+ variants (the advertiser is spending), plus days_active & longevity_score — the signals ad-spy tools charge $99/mo for. Full creatives, CTAs, landing pages. Token-free official Ad Library source. Pay per ad.

## What you get per record
`ad_archive_id` · `ad_creative_bodies` · `ad_creative_link_captions` · `ad_creative_link_descriptions` · `ad_creative_link_titles` · `ad_delivery_start_date` · `ad_delivery_stop_date` · `ad_snapshot_url` · `byline` · `card_count` · `categories` · `collation_count` · `collation_id` · `contains_digital_created_media` · `contains_sensitive_content` · `cta_text` · `cta_type` · `currency` · `days_active` · `display_format` · `entity_type` · `has_metrics` · `impressions_lower` · `impressions_midpoint` · `impressions_upper` · `is_active` · `is_scaled` · `link_url` · `longevity_score` · `media_count` · `page_categories` · `page_id` · `page_like_count` · `page_name` · `page_profile_picture_url` · `page_profile_uri` · `parse_confidence` · `publisher_platforms` · `reach_estimate` · `regional_regulation_data` · `scraped_at` · `snapshot_images` · `snapshot_videos` · `spend_lower` · `spend_midpoint` · `spend_upper` · `state_media_run_label` · `targeted_or_reached_countries` · `total_active_time` · `warnings`

## Who uses this
- **Competitive ad intel** — every live creative a competitor runs, with copy and run dates.
- **Creative research / swipe file** — what hooks and formats a niche is testing right now.
- **Ad-spend signal** — advertiser activity as a proxy for budget and campaign cadence.

## Quickstart
1. Get your Apify token: <https://console.apify.com/account/integrations>
2. Run a language example below. Both call the actor and print the results.

| Example | File |
|---|---|
| Python (`apify-client`) | [`examples/python/run.py`](examples/python/run.py) |
| JavaScript (`apify-client`) | [`examples/javascript/run.js`](examples/javascript/run.js) |
| Sample output (real records) | [`examples/sample_output.json`](examples/sample_output.json) |

## Example input
```json
{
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
}
```

## Links
- **Actor on Apify Store:** <https://apify.com/bovi/meta-ads-library-scraper>
- **Apify client docs:** [Python](https://docs.apify.com/api/client/python/) · [JavaScript](https://docs.apify.com/api/client/js/)

---
_MIT-licensed examples. The actor runs on the caller's Apify account (you pay platform compute + per-result)._
