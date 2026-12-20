# The Bojax Method — Shopify Online Store 2.0
Standalone custom theme built from the supplied Bojax theme and photos. No dependency on Horizon, Dawn, or another store.

## Install on another Shopify store
1. Upload the theme ZIP in Shopify Admin → Online Store → Themes → Import theme → Upload zip file, or connect the repository's main branch using Shopify's GitHub integration.
2. Open Customize → Theme settings → Course offer, and select the real course product. The homepage uses the configured product's price, compare-at price, availability and checkout variant. Set the course product price to $29.99. Before a product is connected, the advertised prices are shown and the offer button searches for BOJAX Method. If no product is selected, a product with the exact handle bojax-method is used if present. No unrelated product is selected automatically.
3. Configure the actual course delivery app/files, product pricing, refund terms and payment settings independently. A theme does not create products or transfer store data.
4. The course is advertised at $29.99 with no automatic increase. Set the actual course variant price in Shopify to $29.99. The editable two-hour focus countdown loops and does not expire the purchase or change pricing.
5. Review inherited course counts, lifetime access and support promises against the real offering. Use the theme editor to update the hero, portraits, curriculum, offer and FAQ. Preview mobile and desktop before publishing.

Confirm rights to the photographs and course content before distribution or publication.

## Bundled type and icons
Inter Variable (SIL Open Font License) and Font Awesome Free 6.7.2 solid SVG icons (CC BY 4.0) by Fonticons, Inc. are embedded without third-party CDN calls. License texts are in the repository's licenses directory.

## Black and gold checkout
The cart and storefront purchase buttons are themed in this repository. Shopify-hosted checkout is managed separately and cannot be styled by the theme's CSS. On the receiving store, open Shopify Admin > Settings > Checkout > Configurations > Edit > Settings. Set the main background to #151513, order summary background to #1C1C19, accent and button colors to #DEC79C, and use a legible light text treatment where the checkout editor supports it. Choose Inter or the closest available sans-serif font, upload the store logo, verify text contrast and save the intended checkout configuration. The checkout editor controls available settings and default payment button wording.

## Customer reviews
The reviews section appears immediately above FAQ. Five merchant-confirmed authentic reviews with verified purchases are included. Three display by default; the See more / Show less control expands the remaining two. The optional aggregate rating remains disabled until confirmed.

## TikTok videos
The three supplied clips are compressed silent MP4 videos bundled inside standard JavaScript theme assets. This avoids unsupported video file extensions during GitHub sync. The videos are decoded into local browser media URLs and have poster stills. Videos autoplay muted, play inline, loop, and use a custom pause or play button with no native browser controls. Motion-sensitive visitors can play clips manually. If a receiving store prevents playback of bundled browser media URLs, upload the original clips to Shopify Admin > Content > Files and select them in the three video override settings of the Bojax TikTok videos section. The TikTok view-count heading is merchant-editable; verify it matches the actual view total.

The sample customer cards use Lorem ipsum and example names in a visibly labeled sample review layout. Switch that layout off in the section settings or publish genuine feedback. Publish the genuine rating and actual reviews once available. The focus countdown automatically restarts every two hours by default, without implying a permanent price will expire.
