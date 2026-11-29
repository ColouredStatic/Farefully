# Grocery observation policy

29 November 2026: withdraw the previous public snapshot (112 records, including historical October data and November listing rows). The prior individual observations cannot currently be substantiated; they are retained in repository history, not a live data source. Do not treat category URLs or refreshed timestamps as price verification.

Public price and weekly offer imports require verificationStatus=verified, sourceType=retailer-product, exact product name and pack, price, sourceUrl, observedAt, and a non-empty evidenceRef pointing to a retained review record. A reviewer must actually observe the exact pack price on the retailer's product listing, document the source and time, and record any offer conditions and expiry. The schema alone does not establish authenticity. Do not claim local availability from online listings. No guessed prices, dates, or promotion terms.

An empty snapshot is valid. Private household prices and clearly labelled benchmark estimates remain operational. Prior claims of verified November prices should not be relied upon.

A product-specific row on a dated retailer listing may be used if the exact name, pack and price are explicit and an exact product URL is corroborated. Record the actual source date at day precision if necessary, the listing URL, exact product URL and method. Do not refresh the date of an old product page. Use a newer exact dated listing if an older cache differs, recording the discrepancy. No stock or checkout guarantee.
