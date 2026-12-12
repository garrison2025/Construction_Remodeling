# V1.8 implementation status

- Owner authorization: 2026-12-12, proceed with development despite unresolved independent commercial evidence. This does not mean double-70%, payout or AI-resilience gates passed.
- Scope: 33 planned tools, six categories, 47 candidate routes and 404. Development preview only. All output is noindex/nofollow; do not publish until gates pass. Working brand BUILD / STUDIO is not approved or trademark-cleared.
- Implemented: baseline calculations for each of the 33 tools, static route generator, shared form and result engine, several measurement/grid/cut diagrams, IndexedDB-backed room model, explicit room application, stale snapshot tracking, JSON import and CSV/JSON export. No remote APIs, ads, analytics, or paid dependencies.
- Not implemented in full: exact rational math across all tools; complex geometry/opening union; cross-project SKU identity and inventory transactions (mixed-length finite inventory and bounded cost optimization now implemented in Linear Feet); layout patterns, material accessories, automatic cross-tool recalculation and full transactional material inventory, complete six task families and 80 diagrams; authoritative product and budget references; 330 independent approved golden cases; full SERP mapping, formal Design Lock, cross-browser/accessibility/performance, actual production/advertising isolation. Existing demo rates and dimensions are explicitly illustrative. Do not claim production completion.
- SEO titles/description reflect current preview functionality, not the final V1.6 candidate metadata. No canonical host or sitemap until the domain and release whitelist are approved.
- Cloudflare Pages settings when ready for a development preview: framework None, build command npm run build, output dist, Node 22. Do not enable public indexing.
- Test command: npm run check. A passing smoke suite does not substitute for the V1.8 acceptance contract.

Linear Feet cut mode supports mixed stock sizes, finite existing stock, purchase options and three objectives. Exhaustive search is limited to 12 cuts and 200,000 states; heuristic plans never claim optimality. This does not implement persistent inventory or dimensional material compatibility.

Project Studio now stores a versioned room model and snapshots in one local IndexedDB object store, supports explicit dimension application to compatible tools, and flags saved snapshots stale after a room revision changes. This is not complete material/SKU reservation or automatic project-wide recalculation. Browser persistence and concurrent-tab tests remain pending.

## UI V2 hybrid implementation candidate
Owner accepted recommended direction (Architectural Studio main visual, engineering cut workspace, mobile task flow). This change keeps all calculation engine and project storage code and routes; adds a homepage room measurement, structured cut and stock inputs, priority result selection and mobile result dock. Design review and actual deployed browser evidence are separate from code acceptance; this is not a claim of completed all professional features or independent Design Lock.

## V2.1 planning visuals
Accurate straight edge-start layout cell sizes for pavers and drop ceilings, range comparison for estimates with low/mid/high results, shared project measurement summary, selected room footprint and explicit recalculation of stale room-linked snapshots. No alternate patterns, joint spacing, material pooling, automatic recalculation or combined project cost claim. Existing numeric engine and project database schema remain unchanged.

## V2.2 rectangular material layouts
Paver: internal joint width, rotated orientation, straight and half-pitch running bond, purchase-cost estimate and geometry shared by counts and SVG. Ceiling: edge-start or equal balanced borders, full/partial tile counts. Draw up to 1,000 positions; calculate up to 1,000,000. No offcut reuse, minimum border cut constraints, herringbone, perimeter gap or structural ceiling grid design. Prices are examples, not current product quotes. No route/index changes.

## V2.3 exterior takeoff
Soffit supports separate measured edge records with explicit SKU, effective width, cut depth, stock length, channels and price, grouped only by identical specification; structured purchase lines stored with snapshots. Lap siding uses rectangular opening unions, deducts fully covered exposed course bands, retains partial-notch stock, splits remaining runs by stock and minimum piece length, and draws courses/openings. No structural fastening, staggered seam certification, ventilation assessment, fascia accessory package counts or project-wide pooled purchasing yet. Preview/indexing unchanged.

Selected material-order workflow: user-selected current soffit snapshots contribute structured lines; matching explicit SKU/specification/price records sum conservatively, unnamed single-product records remain separate. Stale and invalid lines are excluded, with CSV export. No automatic stock pooling, purchase execution, duplicate scope inference or project-wide inventory lock.

## V2.4 flooring and carpet
Laminate/hardwood retain labeled area coverage mode and add fixed-size rectangular plank layout: perimeter gap, 90-degree orientation, straight/half-plank rows, minimum end and edge widths, conservative whole-board reserve and actual pack count. Carpet adds strip direction comparison, straight pattern repeat, usable roll length and itemized cost. Order snapshots carry explicit SKU/specification lines; compatible package quantities and carpet area may be added, and linked snapshot recalculation refreshes material lines. No random-length hardwood, offcut reuse, drop-match patterns, installation certification or shared inventory optimization. No route/index changes.

## V2.5 multi-region material takeoff
Seven tools extended: metal roof per measured slope and length/price group; shingles per plane with explicit slope or projected basis; insulation and blown-in shared-product non-overlapping regions; exterior paint separate finish/primer containers; interior optional ceiling, primer and allowance; concrete separate slab depths and mutually exclusive bagged or ready-mix order. Structured material lines extend order support to these tools. Not structural/thermal compliance, regional price database, automatic overlap detection or offcut pooling. Existing URLs/indexing unchanged.

## V2.6 landscape, finish and installed-cost tools
Ten tools extended: gravel, mulch, sod, polymeric sand, grout, stucco, fence, gutter, deck, countertop. Independent measured regions, explicit unit/price and mutually exclusive bag/bulk or weight/volume selection; fence sections/posts/gates; gutter installed outlet extras; countertop billing/edge costs. Seven new tools return structured material lines (gravel, mulch, sod, polymeric sand, grout, stucco, fence), bringing total to 18 of 33. Installed-only estimates are not material orders. No structural design, overlapping-region detection, pooled inventory or current market quotes. Existing routes and preview indexing unchanged.

## V2.7 remaining material-order contracts
Siding, lap siding, pavers, ceiling tiles and light fixtures emit structured purchase lines; Linear Feet cut mode includes only newly purchased stock; Trim adds explicit feasible stock cut mode, with no order generated from the theoretical lower bound. All seven added contracts are supported in appropriate modes; measurements and installed-only estimates remain non-order results. No suspension design, electrical design certification or shared stock transaction. Existing routes/indexing unchanged.

## V2.7 SEO foundation
The V1.6 page registry is now implemented as 47 route metadata records, with source primary keyword and per-route research candidate counts totaling 639. Some titles deliberately narrow scope to implemented features. Build writes unique page titles, current tool descriptions and Open Graph text. Home H1 describes the actual site. Counts are research allocation, not proof of live SERP approval or keyword ranking. Full keyword rows remain in the V1.6 research export; no keyword stuffing. No domain/canonical/sitemap selection and all pages still noindex until release. Project/diagrams retain planned noindex policy.

A separate pull-request/manual CI browser job serves the actual dist over loopback HTTP with generated security headers and tests Chromium layouts, real IndexedDB persistence, room revision recalculation, cross-tab reads and order CSV. Playwright is a pinned temporary CI-only package, not a production dependency. Monthly scheduled CI remains the existing lightweight numeric/build check. Hosted Cloudflare verification remains separate.
