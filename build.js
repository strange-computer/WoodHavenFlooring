/**
 * Woodhaven Flooring — static page generator
 * Generates: service-areas/ (hub + 34 Orange County city pages),
 * blog/ (index + posts), sitemap.xml, robots.txt
 * Run: npm run build
 */

const fs = require("fs");
const path = require("path");

const DOMAIN = "https://www.woodhavenflooring.com";
const TODAY = "2026-07-10";

/* ── City hero images (verified Unsplash) cycled across pages ── */
const CITY_IMAGES = [
  "photo-1774215915498-26022d889b34",
  "photo-1560184897-1ee3713708ee",
  "photo-1783125126731-b0999cb19aa4",
  "photo-1628838481489-d9d5b860566e",
  "photo-1761053130711-2515ef532bb5",
  "photo-1607403219525-6c60fa4f20fa",
  "photo-1611072337226-1140ab367200",
  "photo-1782353863064-838f7200ba61",
];
const img = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ══════════════════════════════════════════════════════════════
   CITY DATA — 34 incorporated Orange County cities
   ══════════════════════════════════════════════════════════════ */

const CITIES = [
  {
    slug: "anaheim", name: "Anaheim", region: "North Orange County",
    tagline: "From Colony District bungalows to Anaheim Hills customs.",
    p1: "Anaheim's flooring story runs from the 1910s bungalows of the Anaheim Colony Historic District to the postwar tracts that replaced the orange groves in the 1950s. Under decades of carpet, most of these homes still hold their original oak strip — and in the Colony, old-growth Douglas fir.",
    p2: "We refinish and repair both, weave in seamless patches where floor furnaces once sat, and install new hardwood in Anaheim Hills homes that never had it. Same-day written estimates across every ZIP in the city.",
    hoods: ["Anaheim Colony Historic District", "Anaheim Hills", "West Anaheim", "Platinum Triangle"],
    nearby: ["fullerton", "orange", "placentia", "buena-park", "garden-grove"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "aliso-viejo", name: "Aliso Viejo", region: "South Orange County",
    tagline: "Engineered-wood expertise for OC's newest city.",
    p1: "Incorporated in 2001, Aliso Viejo is Orange County's newest city, and nearly every home here sits on a concrete slab built from the 1980s onward. That means engineered hardwood territory — and engineered wood plays by different rules than solid plank.",
    p2: "We install glue-down and floating engineered floors correctly the first time, and we're one of the few companies that will refinish thin-wear-layer engineered wood other contractors turn away. Ask us what your floor can take before you replace it.",
    hoods: ["Glenwood", "Westridge", "Pacific Park", "Aliso Town Center"],
    nearby: ["laguna-niguel", "laguna-hills", "laguna-beach", "lake-forest", "mission-viejo"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "brea", name: "Brea", region: "North Orange County",
    tagline: "Oil-boom cottages downtown, hillside customs above.",
    p1: "Brea grew up twice: once as a 1920s oil boomtown, leaving a core of Craftsman cottages near Brea Boulevard, and again in the 1980s and '90s as custom homes climbed into Carbon Canyon and the Olinda hills.",
    p2: "We restore the old fir and oak in the downtown cottages and install wide-plank hardwood in the hillside homes — including stair systems that match the floors they meet.",
    hoods: ["Downtown Brea", "Olinda Village", "Carbon Canyon", "Country Hills"],
    nearby: ["la-habra", "fullerton", "placentia", "yorba-linda"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "buena-park", name: "Buena Park", region: "North Orange County",
    tagline: "1950s ranch tracts with oak hiding under the carpet.",
    p1: "Buena Park boomed in the same decade Knott's Berry Farm did, and its ranch-style tracts were almost universally floored in red oak strip — then almost universally carpeted over by the 1970s.",
    p2: "Pulling that carpet up is the best flooring decision most Buena Park homeowners will ever make. We sand, repair pet stains and plywood patches, and finish those floors back to what they were in 1955.",
    hoods: ["Bellehurst", "Los Coyotes", "West Buena Park"],
    nearby: ["la-palma", "cypress", "fullerton", "anaheim", "stanton"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "costa-mesa", name: "Costa Mesa", region: "Coastal Orange County",
    tagline: "Eastside mid-centuries and Westside creative spaces.",
    p1: "Costa Mesa's Eastside is one of the county's best hunting grounds for intact mid-century floors — 1950s and '60s homes on raised foundations with oak that has never seen a sander. The Westside adds studios and remodels where new wood goes in over slab.",
    p2: "We refinish the originals, install the new, and handle the humidity swing that comes with living a mile from the water. Free onsite estimates anywhere in the city.",
    hoods: ["Eastside", "Westside", "Mesa Verde", "South Coast Metro"],
    nearby: ["newport-beach", "huntington-beach", "fountain-valley", "santa-ana", "irvine"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "cypress", name: "Cypress", region: "North Orange County",
    tagline: "Slab-built 1960s tracts, done right with engineered wood.",
    p1: "Cypress converted from dairy land to housing tracts almost overnight in the 1960s, and nearly all of it was built slab-on-grade. Some tracts got oak; many got vinyl and carpet from day one.",
    p2: "That makes Cypress a mix of refinish work and fresh glue-down installation. We moisture-test every slab before a single board goes down — the step that separates a 40-year floor from a callback.",
    hoods: ["Sorrento", "College Park", "Cypress Village"],
    nearby: ["la-palma", "los-alamitos", "buena-park", "stanton", "garden-grove"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "dana-point", name: "Dana Point", region: "Coastal Orange County",
    tagline: "Lantern District cottages and harbor-view customs.",
    p1: "Dana Point pairs 1920s–40s Lantern District cottages with bluff-top customs overlooking the harbor, and both live with the same tenant: marine air. Salt, moisture, and bright coastal light are hard on wood finishes.",
    p2: "We finish floors here with harder-wearing, UV-stable systems and acclimate every board before installation. From Capistrano Beach to Monarch Beach, we know what the coast does to wood.",
    hoods: ["Lantern District", "Capistrano Beach", "Monarch Beach", "Dana Point Harbor"],
    nearby: ["san-clemente", "san-juan-capistrano", "laguna-niguel", "laguna-beach"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "fountain-valley", name: "Fountain Valley", region: "Central Orange County",
    tagline: "A nice place to live — with 1960s tracts worth restoring.",
    p1: "Fountain Valley was master-planned in the 1960s, and its tidy tract homes were built fast on slab foundations. Some carry original oak parquet — a format most flooring companies no longer know how to repair.",
    p2: "We do. We restore parquet, replace failed tiles invisibly, and install modern plank floors where owners want a new look. Written bids, no surprises.",
    hoods: ["Green Valley", "Westmont", "Talbert"],
    nearby: ["huntington-beach", "costa-mesa", "westminster", "garden-grove", "santa-ana"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "fullerton", name: "Fullerton", region: "North Orange County",
    tagline: "College-town bungalows with century-old floors.",
    p1: "Fullerton has one of North County's richest stocks of pre-war housing — Craftsman bungalows around downtown, Spanish revivals in Golden Hill, and estates in Raymond Hills, many with floors approaching their hundredth birthday.",
    p2: "Old floors like these can usually be saved, but they need someone honest about how many sandings they have left. We'll tell you up front, then make the most of every millimeter.",
    hoods: ["Downtown Fullerton", "Golden Hill", "Raymond Hills", "Sunny Hills"],
    nearby: ["brea", "placentia", "anaheim", "buena-park", "la-habra"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "garden-grove", name: "Garden Grove", region: "Central Orange County",
    tagline: "Postwar boom city, wall-to-wall oak under the carpet.",
    p1: "Few cities grew faster than Garden Grove in the 1950s, and the builders of that boom put red oak strip in nearly every living room and hallway. Sixty years of carpet, pads, and staples later, most of it is still there — and still saveable.",
    p2: "We handle the full arc: carpet out, tack strips and staples up, boards repaired, four sanding passes, and a finish that brings back the 1955 shine.",
    hoods: ["West Garden Grove", "Historic Main Street", "Garden Grove Park"],
    nearby: ["westminster", "stanton", "santa-ana", "anaheim", "cypress"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "huntington-beach", name: "Huntington Beach", region: "Coastal Orange County",
    tagline: "Surf City cottages, harbour homes, and salt-air finishes.",
    p1: "Huntington Beach runs from narrow-lot downtown cottages a block off the pier to waterfront homes in Huntington Harbour — and every one of them lives with salt air, sand tracked in daily, and hard coastal sunlight.",
    p2: "We spec finishes for exactly that: harder wear layers, UV-resistant top coats, and matte sheens that hide the beach a little longer between cleanings.",
    hoods: ["Downtown", "Huntington Harbour", "Seacliff", "Oak View"],
    nearby: ["seal-beach", "fountain-valley", "westminster", "costa-mesa"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "irvine", name: "Irvine", region: "Central Orange County",
    tagline: "Master-planned villages, precision-installed hardwood.",
    p1: "Irvine's villages span five decades of construction — 1970s Woodbridge to brand-new Great Park neighborhoods — and virtually all of it is slab-built, which makes engineered hardwood the format of choice.",
    p2: "We install glue-down and floating systems to manufacturer spec (the detail HOAs and warranties care about), and we refinish the earlier generation of Irvine floors that are now 30 years old and showing it.",
    hoods: ["Woodbridge", "Turtle Rock", "Northwood", "Great Park", "University Park"],
    nearby: ["tustin", "lake-forest", "costa-mesa", "santa-ana", "newport-beach"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "la-habra", name: "La Habra", region: "North Orange County",
    tagline: "Avocado-heritage neighborhoods with pre-war floors.",
    p1: "La Habra's older core — the blocks around La Habra Boulevard — dates to the 1920s and '30s, when the city was avocado orchards. Those homes hold fir and oak floors laid before World War II, ringed by postwar tracts from the 1950s.",
    p2: "We restore both generations, and we're straight with owners of the oldest homes about how much wood is left to work with before we ever start a sander.",
    hoods: ["Downtown La Habra", "Country Hills", "Westridge"],
    nearby: ["brea", "fullerton", "buena-park"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "la-palma", name: "La Palma", region: "North Orange County",
    tagline: "OC's smallest city, some of its best-kept tract floors.",
    p1: "At under two square miles, La Palma is Orange County's smallest city — a pocket of well-kept 1960s and '70s homes where original hardwood often survived because owners stayed put for decades.",
    p2: "We've refinished floors here where a single family walked them for fifty years. Careful repair, custom stain matching, and finishes chosen for real family life.",
    hoods: ["Walker Junior High area", "Central La Palma"],
    nearby: ["buena-park", "cypress", "los-alamitos"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "laguna-beach", name: "Laguna Beach", region: "Coastal Orange County",
    tagline: "Artist cottages and canyon homes, finished for sea air.",
    p1: "Laguna Beach's housing is unlike anywhere else in the county — 1920s artist cottages in the Village, board-and-batten hideaways up Bluebird Canyon, and glass-walled moderns on the bluffs. Almost none of it is standard, and neither are the floors.",
    p2: "We do custom work here: odd widths, curved thresholds, patching century-old fir, and finishing everything to survive marine air and sandy feet.",
    hoods: ["The Village", "Bluebird Canyon", "Top of the World", "North Laguna"],
    nearby: ["dana-point", "laguna-niguel", "aliso-viejo", "newport-beach"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "laguna-hills", name: "Laguna Hills", region: "South Orange County",
    tagline: "From Nellie Gail estates to 1970s originals.",
    p1: "Laguna Hills ranges from 1970s tract homes near the old El Toro Road corridor to the sprawling equestrian estates of Nellie Gail Ranch, where custom homes deserve custom floors.",
    p2: "We refinish the originals, and in the estates we install wide-plank European oak, herringbone, and stair systems — the details that separate a nice house from a finished one.",
    hoods: ["Nellie Gail Ranch", "Moulton Ranch", "Indian Hills"],
    nearby: ["laguna-woods", "aliso-viejo", "lake-forest", "mission-viejo", "laguna-niguel"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "laguna-niguel", name: "Laguna Niguel", region: "South Orange County",
    tagline: "Planned-community polish, coastal-breeze durability.",
    p1: "Laguna Niguel was one of California's first master-planned communities, built out largely through the 1980s and '90s on slab foundations with an ocean breeze rolling up Salt Creek.",
    p2: "That combination calls for properly acclimated engineered hardwood and moisture-aware installation — our standard practice, not an upsell. We also refinish the first generation of floors now reaching thirty years old.",
    hoods: ["Ocean Ranch", "Bear Brand", "Marina Hills", "Beacon Hill"],
    nearby: ["dana-point", "aliso-viejo", "laguna-hills", "san-juan-capistrano", "mission-viejo"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "laguna-woods", name: "Laguna Woods", region: "South Orange County",
    tagline: "Quiet, clean, HOA-friendly flooring for the Village.",
    p1: "Laguna Woods is largely the Laguna Woods Village community, where flooring projects come with their own rules: HOA approvals, sound-rating requirements, and neighbors close enough to care about dust and noise.",
    p2: "We work here often — dust-contained sanding, sound-rated underlayments, tidy single-day installs where possible, and paperwork your HOA will actually approve.",
    hoods: ["Laguna Woods Village", "The Towers"],
    nearby: ["laguna-hills", "aliso-viejo", "lake-forest", "irvine"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "lake-forest", name: "Lake Forest", region: "South Orange County",
    tagline: "From El Toro originals to Baker Ranch new builds.",
    p1: "Lake Forest spans the county's growth story: 1960s–70s neighborhoods from its El Toro days, 1990s Foothill Ranch and Portola Hills, and the brand-new homes of Baker Ranch.",
    p2: "We refinish the older generation — much of it hiding decent oak under carpet — and install engineered plank in the newer slab-built homes, matched to each era's construction.",
    hoods: ["Foothill Ranch", "Portola Hills", "Baker Ranch", "The Village"],
    nearby: ["mission-viejo", "irvine", "laguna-hills", "rancho-santa-margarita", "aliso-viejo"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "los-alamitos", name: "Los Alamitos", region: "North Orange County",
    tagline: "Small-town streets, mid-century floors worth saving.",
    p1: "Los Alamitos keeps a small-town feel rare in the county — a compact core of 1950s homes where original oak strip is the rule, not the exception, once the carpet comes up.",
    p2: "We've patched floor-furnace cutouts and refinished floors on these streets for years. Most homes here need repair and refinishing, not replacement, and we'll tell you which honestly.",
    hoods: ["Old Town Los Alamitos", "Carrier Row", "Rossmoor-adjacent"],
    nearby: ["seal-beach", "cypress", "la-palma", "garden-grove"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "mission-viejo", name: "Mission Viejo", region: "South Orange County",
    tagline: "The original master plan, and its 50-year-old floors.",
    p1: "Mission Viejo set the template for planned South County living in the late 1960s, and its earliest neighborhoods are now more than fifty years old — with parquet entries, oak kitchens, and stair treads that have earned a second life.",
    p2: "We refinish that first generation, repair sun-faded stain lines where drapes used to hang, and install modern wide plank in remodels around the lake.",
    hoods: ["Lake Mission Viejo", "Casta del Sol", "Aegean Hills", "Cordova"],
    nearby: ["lake-forest", "laguna-hills", "rancho-santa-margarita", "san-juan-capistrano", "aliso-viejo"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "newport-beach", name: "Newport Beach", region: "Coastal Orange County",
    tagline: "Wide-plank European oak for the harbor's finest homes.",
    p1: "From Balboa Island cottages to Newport Coast estates, this is the county's most demanding flooring market — homes where a floor is a design statement and the water is never more than a mile away.",
    p2: "We install wide-plank European oak, fumed and wire-brushed finishes, and herringbone; we also maintain and refinish the floors we and others have laid, on a schedule that suits second homes.",
    hoods: ["Balboa Island", "Lido Isle", "Corona del Mar", "Newport Coast", "Balboa Peninsula"],
    nearby: ["costa-mesa", "huntington-beach", "irvine", "laguna-beach"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "orange", name: "Orange", region: "Central Orange County",
    tagline: "Old Towne restoration is our specialty work.",
    p1: "Old Towne Orange is the largest National Register historic district in California — a square mile of Victorians, Craftsmans, and bungalows where original fir and oak floors are part of the architecture, not just a surface.",
    p2: "Historic restoration is our favorite work: board-by-board repair, salvaged-wood patching, and finishes appropriate to a century-old home. We also serve the rest of the city, from El Modena to Orange Park Acres.",
    hoods: ["Old Towne", "Orange Park Acres", "El Modena", "Serrano Heights"],
    nearby: ["anaheim", "santa-ana", "tustin", "villa-park", "garden-grove"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "placentia", name: "Placentia", region: "North Orange County",
    tagline: "Citrus-era Craftsmans and quiet postwar streets.",
    p1: "Placentia's old downtown and the streets around Bradford Park hold Craftsman-era homes from its citrus-packing days, surrounded by solid postwar neighborhoods from the 1950s and '60s.",
    p2: "We restore the pre-war fir and oak, refinish the tract-era strip floors, and repair the plywood patches and pet stains that decades leave behind. A gleaming floor is usually already there, waiting.",
    hoods: ["Old Town Placentia", "Bradford Park", "Alta Vista"],
    nearby: ["brea", "fullerton", "yorba-linda", "anaheim"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "rancho-santa-margarita", name: "Rancho Santa Margarita", region: "South Orange County",
    tagline: "1990s homes reaching their first refinish.",
    p1: "Rancho Santa Margarita was built almost entirely in the late 1980s and 1990s, which means its first generation of hardwood floors is arriving at refinishing age right about now.",
    p2: "Whether your floor is solid oak that can take a full resand or engineered plank that needs a lighter touch, we'll assess the wear layer honestly and give you a written plan — refinish, recoat, or replace.",
    hoods: ["Melinda Heights", "Dove Canyon-adjacent", "Central RSM", "Robinson Ranch"],
    nearby: ["mission-viejo", "lake-forest"],
    post: "engineered-vs-solid-south-orange-county",
  },
  {
    slug: "san-clemente", name: "San Clemente", region: "Coastal Orange County",
    tagline: "Ole Hanson Spanish Colonials, thin floors, careful hands.",
    p1: "San Clemente's 1920s Ole Hanson-era Spanish Colonials come with a catch most flooring companies won't mention: their narrow, thin-sawn oak can often be sanded only once more before the nails show.",
    p2: "We tell you that up front — it's the kind of honesty this work requires. Then we make that last sanding count, or recommend a recoat that buys the floor another decade without removing wood.",
    hoods: ["Southwest San Clemente", "The Pier Bowl", "Talega", "Forster Ranch"],
    nearby: ["dana-point", "san-juan-capistrano"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "san-juan-capistrano", name: "San Juan Capistrano", region: "South Orange County",
    tagline: "Floors for the county's oldest neighborhood.",
    p1: "San Juan Capistrano holds Los Rios Street — the oldest continuously occupied neighborhood in California — plus adobe-era landmarks and equestrian estates in the hills. History is the whole point here.",
    p2: "We work accordingly: sensitive restoration in the old homes, reclaimed and hand-scraped installations that suit the town's character, and honest guidance on what historic wood can and can't take.",
    hoods: ["Los Rios District", "Mission area", "San Juan Hills", "The Hunt Club"],
    nearby: ["dana-point", "san-clemente", "laguna-niguel", "mission-viejo"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "santa-ana", name: "Santa Ana", region: "Central Orange County",
    tagline: "Floral Park, French Park, and the county's great old homes.",
    p1: "Santa Ana's historic districts — Floral Park, French Park, Washington Square, Wilshire Square — hold the county's deepest collection of 1920s and '30s homes, with quarter-sawn oak and fir floors that were built to outlive their owners.",
    p2: "We've restored floors in all of them. Board replacement with period-correct wood, custom stain blending, and finishes that respect an old home's character rather than fighting it.",
    hoods: ["Floral Park", "French Park", "Washington Square", "Wilshire Square", "Park Santiago"],
    nearby: ["orange", "tustin", "garden-grove", "costa-mesa", "fountain-valley", "irvine"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "seal-beach", name: "Seal Beach", region: "Coastal Orange County",
    tagline: "Old Town cottages steps from the pier.",
    p1: "Old Town Seal Beach packs a century of beach cottages into a few walkable blocks off Main Street, and those floors live a double life: charming original wood above, ocean-damp air below.",
    p2: "We refinish and repair Old Town's originals with moisture in mind, and we handle Leisure World's flooring rules — sound ratings, approvals, tidy fast installs — as a matter of routine.",
    hoods: ["Old Town", "The Hill", "Leisure World", "College Park East"],
    nearby: ["los-alamitos", "huntington-beach", "westminster", "cypress"],
    post: "wood-floors-coastal-orange-county",
  },
  {
    slug: "stanton", name: "Stanton", region: "North Orange County",
    tagline: "Compact postwar homes, honest flooring work.",
    p1: "Stanton's compact postwar neighborhoods were built quickly in the 1950s and '60s, a mix of slab and raised foundations where flooring surprises — good and bad — wait under decades of coverings.",
    p2: "We give straight assessments here: some floors deserve a full refinish, some need targeted board repair, and some slabs are better served with new engineered plank. You'll get the honest version, in writing.",
    hoods: ["Central Stanton", "Pacific West"],
    nearby: ["cypress", "garden-grove", "anaheim", "buena-park", "westminster"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "tustin", name: "Tustin", region: "Central Orange County",
    tagline: "Old Town charm, hangar-district new builds.",
    p1: "Old Town Tustin keeps a walkable core of Victorian and early-1900s homes with original floors worth protecting, while Tustin Legacy fills the old air base with brand-new construction that's all slab and engineered plank.",
    p2: "We serve both ends: museum-quality restoration on the old streets, precision glue-down installation in the new ones, and everything between in the 1960s tracts that connect them.",
    hoods: ["Old Town Tustin", "Tustin Legacy", "Tustin Ranch"],
    nearby: ["santa-ana", "irvine", "orange"],
    post: "refinishing-historic-orange-county-homes",
  },
  {
    slug: "villa-park", name: "Villa Park", region: "Central Orange County",
    tagline: "Estate lots, custom homes, statement staircases.",
    p1: "Villa Park is the county's hidden estate city — half-acre lots, custom homes, and a population smaller than most high schools. Flooring projects here are rarely small and never standard.",
    p2: "We do full-home installations in wide-plank oak and walnut, custom stair systems with matching treads and rails, and the kind of finish work that holds up to a discerning eye.",
    hoods: ["Villa Park proper", "Serrano-adjacent estates"],
    nearby: ["orange", "anaheim", "yorba-linda"],
    post: "wood-stairs-luxury-homes",
  },
  {
    slug: "westminster", name: "Westminster", region: "Central Orange County",
    tagline: "Little Saigon and the 1950s tracts around it.",
    p1: "Westminster's 1950s and '60s tract homes surround the county's most vibrant commercial district in Little Saigon, and like their neighbors across North County, most were floored in oak and carpeted within a generation.",
    p2: "We uncover, repair, and refinish those originals, and install new hardwood where remodels call for it — with clear communication and firm written pricing at every step.",
    hoods: ["Little Saigon", "Westminster Village", "Midway City-adjacent"],
    nearby: ["garden-grove", "huntington-beach", "fountain-valley", "seal-beach", "santa-ana"],
    post: "under-the-carpet-north-orange-county",
  },
  {
    slug: "yorba-linda", name: "Yorba Linda", region: "North Orange County",
    tagline: "Gracious living deserves gracious floors.",
    p1: "The 'Land of Gracious Living' is equestrian estates, generous lots, and custom homes from the 1970s through today — houses with entries, stair halls, and great rooms that ask more of a floor than a tract home ever will.",
    p2: "We deliver estate-grade work: wide plank, herringbone, custom stains blended on site, and staircases built to match. Refinishing the city's earlier generation of floors is equally in our wheelhouse.",
    hoods: ["East Lake Village", "Hidden Hills", "Bryant Ranch", "Old Yorba Linda"],
    nearby: ["placentia", "brea", "anaheim", "villa-park"],
    post: "wood-stairs-luxury-homes",
  },
];

const cityBySlug = Object.fromEntries(CITIES.map((c) => [c.slug, c]));
const cityLink = (slug, fromDepth1) =>
  `<a href="${fromDepth1 ? "../service-areas/" : ""}${slug}.html">${cityBySlug[slug].name}</a>`;

/* ══════════════════════════════════════════════════════════════
   BLOG POSTS — each interlinks city pages
   ══════════════════════════════════════════════════════════════ */

const POSTS = [
  {
    slug: "refinishing-historic-orange-county-homes",
    title: "The Complete Guide to Refinishing Original Hardwood in Orange County's Historic Homes",
    date: "2026-06-12",
    dateLabel: "June 12, 2026",
    hero: "photo-1616486338812-3dadae4b4ace",
    excerpt: "Old Towne Orange, Floral Park, Old Town Tustin — the county's historic districts hold century-old floors that can usually be saved. Here's how we decide, and what owners should know first.",
    related: ["wood-floors-coastal-orange-county", "floor-heater-patch-repairs", "choosing-hardwood-stain-color"],
    body: `
<p>Orange County has more pre-war housing than most people realize, and nearly all of it was built over solid wood floors. <a href="../service-areas/orange.html">Old Towne Orange</a> alone is the largest National Register historic district in California; <a href="../service-areas/santa-ana.html">Santa Ana's</a> Floral Park and French Park hold blocks of 1920s homes with quarter-sawn oak that modern mills simply don't produce anymore.</p>
<p>The first question with any historic floor is not "how does it look?" but "how much wood is left?" Every sanding removes material, and the narrow, thin-sawn oak common in <a href="../service-areas/san-clemente.html">San Clemente's</a> Ole Hanson Spanish Colonials and the 1930s cottages of <a href="../service-areas/fullerton.html">Fullerton</a> may only have one sanding left before nail heads surface. A company that doesn't measure this before quoting is a company guessing with your floor.</p>
<h2>What a proper historic refinish involves</h2>
<p>Done right, the process is closer to restoration than renovation. Damaged boards get replaced with period-correct salvaged wood — the patina of old-growth timber can't be faked with new stock. Floor-furnace cutouts, common in the bungalows of <a href="../service-areas/anaheim.html">Anaheim's Colony District</a> and <a href="../service-areas/placentia.html">Old Town Placentia</a>, get woven in board by board rather than patched as a visible square. Stain is blended on site to match what eighty years of light have done to the surrounding wood.</p>
<p>Finish choice matters as much as sanding. A century-old home in <a href="../service-areas/tustin.html">Old Town Tustin</a> or the Los Rios district of <a href="../service-areas/san-juan-capistrano.html">San Juan Capistrano</a> wants a finish that can be repaired and renewed — hardwax oil or a satin polyurethane — not a plastic-bright gloss that fights the architecture.</p>
<h2>When to recoat instead</h2>
<p>If a floor is thin but the finish is merely tired, a screen-and-recoat removes no wood at all and buys another decade. It's a fraction of the cost of a full refinish, and it's what we recommend more often than owners expect. The honest answer is sometimes the cheaper one.</p>
<p>If you own a historic home anywhere in the county, start with a free onsite assessment — we'll measure what's there and put every option in writing.</p>`,
  },
  {
    slug: "wood-floors-coastal-orange-county",
    title: "Salt Air and Sand: Caring for Wood Floors in Coastal Orange County",
    date: "2026-05-28",
    dateLabel: "May 28, 2026",
    hero: "photo-1782353863064-838f7200ba61",
    excerpt: "From Seal Beach to San Clemente, the coast is glorious and merciless. What marine air, tracked-in sand, and bright sun do to hardwood — and how to spec a floor that shrugs it off.",
    related: ["engineered-vs-solid-south-orange-county", "refinishing-historic-orange-county-homes", "water-damage-hardwood-restoration"],
    body: `
<p>Every coastal city in the county has its own housing character — the Old Town cottages of <a href="../service-areas/seal-beach.html">Seal Beach</a>, downtown <a href="../service-areas/huntington-beach.html">Huntington Beach's</a> narrow-lot beach houses, the artist cottages of <a href="../service-areas/laguna-beach.html">Laguna Beach</a>, harbor-view customs in <a href="../service-areas/dana-point.html">Dana Point</a> — but they all share three enemies: moisture, sand, and sun.</p>
<h2>Moisture: the slow one</h2>
<p>Marine air keeps coastal homes at higher ambient humidity than inland tracts, and wood responds by swelling and shrinking across the seasons. The fix is done before installation, not after: boards acclimated on site for days, moisture-tested slabs, and expansion gaps sized for the coast rather than copied from a manual written for Arizona. In <a href="../service-areas/newport-beach.html">Newport Beach</a>, where wide-plank European oak is the standard, we treat acclimation as non-negotiable — wide boards move more, full stop.</p>
<h2>Sand: the fast one</h2>
<p>Sand is an abrasive, and a beach household grinds it into the finish daily. The counterintuitive answer is a <em>matte or ultra-matte finish</em>: micro-scratches that would glare on a glossy floor disappear on a low-sheen one. Combined with a harder-wearing two-component finish, a matte floor near the pier in <a href="../service-areas/san-clemente.html">San Clemente</a> can look fresh years longer than a gloss floor two miles inland.</p>
<h2>Sun: the sneaky one</h2>
<p>Coastal light is intense, and stains fade unevenly under it — pull up a rug in an <a href="../service-areas/costa-mesa.html">Eastside Costa Mesa</a> mid-century and you'll often find a perfect dark rectangle. UV-inhibiting finishes slow this dramatically, and species choice matters: white oak shifts far less than exotic species that redden or bleach.</p>
<p>Whatever your stretch of coast, the recipe is the same: acclimate properly, finish matte and hard, and choose wood that ages gracefully in the light. We put all of it in writing with a free onsite estimate.</p>`,
  },
  {
    slug: "engineered-vs-solid-south-orange-county",
    title: "Engineered vs. Solid Hardwood: What Makes Sense in South Orange County",
    date: "2026-04-16",
    dateLabel: "April 16, 2026",
    hero: "photo-1783125126731-b0999cb19aa4",
    excerpt: "Nearly every home from Mission Viejo to Aliso Viejo sits on a concrete slab. That single fact should drive your flooring decision more than any showroom sample.",
    related: ["wood-floors-coastal-orange-county", "under-the-carpet-north-orange-county", "hoa-condo-hardwood-installation"],
    body: `
<p>South County is slab country. From the original master plan of <a href="../service-areas/mission-viejo.html">Mission Viejo</a> through <a href="../service-areas/lake-forest.html">Lake Forest</a>, <a href="../service-areas/laguna-hills.html">Laguna Hills</a>, <a href="../service-areas/laguna-niguel.html">Laguna Niguel</a>, <a href="../service-areas/rancho-santa-margarita.html">Rancho Santa Margarita</a>, and <a href="../service-areas/aliso-viejo.html">Aliso Viejo</a> — the county's newest city — homes were built on concrete, not raised foundations. That single fact matters more than anything a showroom will tell you.</p>
<h2>Why slabs favor engineered wood</h2>
<p>Solid ¾-inch hardwood wants to be nailed to a wooden subfloor. Over concrete, your options narrow: engineered hardwood — a real wood wear layer over a dimensionally stable core — glues or floats directly on the slab and handles its moisture behavior far better. Modern engineered floors are not laminate; the surface is genuine oak, walnut, or hickory, and a quality wear layer can be sanded and refinished.</p>
<h2>The wear-layer question nobody asks</h2>
<p>Here's what matters when you're buying: a 4mm+ wear layer can typically take two refinishes over its life; a 2mm layer, one careful refinish; a 0.6mm veneer, none. The first generation of engineered floors installed in <a href="../service-areas/irvine.html">Irvine's</a> villages and across RSM in the 1990s is hitting refinishing age <em>right now</em>, and owners are discovering which builders cheaped out. We measure the wear layer before quoting — we're also one of the few companies willing to refinish thin engineered floors that others turn away.</p>
<h2>Where solid still wins</h2>
<p>Second-story wood subfloors, homes with raised foundations, and buyers planning to stay for decades all still argue for solid plank. And in condo communities like <a href="../service-areas/laguna-woods.html">Laguna Woods Village</a>, the decision is often made for you: HOA sound-rating requirements effectively mandate specific floating engineered systems with acoustic underlayment — a spec we handle routinely.</p>
<p>The honest summary: match the floor to the foundation, insist on a real wear layer, and get the moisture test done. All three come standard with our free onsite estimate, anywhere in South County.</p>`,
  },
  {
    slug: "under-the-carpet-north-orange-county",
    title: "Under the Carpet: What We Find in North OC's Mid-Century Tract Homes",
    date: "2026-03-09",
    dateLabel: "March 9, 2026",
    hero: "photo-1628838481489-d9d5b860566e",
    excerpt: "In the 1950s, builders floored North County in red oak. In the 1970s, everyone carpeted over it. Fifty years later, pulling that carpet up is the best value in home improvement.",
    related: ["floor-heater-patch-repairs", "refinishing-historic-orange-county-homes", "refinish-hardwood-before-selling-home"],
    body: `
<p>Between 1950 and 1965, the orange groves and dairy farms of North Orange County became tens of thousands of tract homes almost overnight — <a href="../service-areas/garden-grove.html">Garden Grove</a>, <a href="../service-areas/buena-park.html">Buena Park</a>, <a href="../service-areas/westminster.html">Westminster</a>, <a href="../service-areas/stanton.html">Stanton</a>, <a href="../service-areas/cypress.html">Cypress</a>, <a href="../service-areas/la-palma.html">La Palma</a>, <a href="../service-areas/los-alamitos.html">Los Alamitos</a>. And their builders did something we're all still benefiting from: they floored nearly every living space in red oak strip, because in 1955 that was simply the cheap, standard choice.</p>
<p>Then the 1970s happened, and wall-to-wall carpet buried almost all of it.</p>
<h2>The reveal</h2>
<p>When we pull carpet in these homes, the odds are genuinely good. Oak under fifty years of carpet has been <em>protected</em> — from sun, from furniture, from wear. The usual finds are fixable: tack-strip nail holes along the walls, staple fields from carpet pad, pet stains that sand out more often than owners fear, and the classic North County scar — a plywood or sheet-metal patch where the floor furnace used to be.</p>
<p>That furnace patch deserves its own article (<a href="floor-heater-patch-repairs.html">we wrote one</a>), but the short version: it can be repaired invisibly by weaving in matched boards, and it's one of our most-requested jobs from <a href="../service-areas/la-habra.html">La Habra</a> down through <a href="../service-areas/fountain-valley.html">Fountain Valley's</a> 1960s tracts.</p>
<h2>What it costs, honestly</h2>
<p>Refinishing an existing oak floor runs a fraction of the cost of installing new hardwood — and the result is usually better, because old-growth oak strip from the 1950s is denser and more stable than most new material. A typical three-bedroom refinish in <a href="../service-areas/brea.html">Brea</a> or anywhere in North County takes about three days: repairs and prep, sanding passes, then finish coats with daily cleanup.</p>
<p>If you're staring at old carpet in a tract home anywhere in North County, lift a corner in a closet and look. If you see wood, call us before you call a carpet company — a free onsite estimate will tell you exactly what's living under there.</p>`,
  },
  {
    slug: "floor-heater-patch-repairs",
    title: "The Floor-Heater Patch: Making a 70-Year-Old Scar Disappear",
    date: "2026-02-02",
    dateLabel: "February 2, 2026",
    hero: "photo-1547609434-b732edfee020",
    excerpt: "Thousands of Orange County homes still carry a plywood square where the floor furnace used to be. Here's how a proper board-woven repair makes it vanish — grain, stain, and all.",
    related: ["under-the-carpet-north-orange-county", "refinishing-historic-orange-county-homes", "parquet-flooring-repair-orange-county"],
    body: `
<p>If your home was built before about 1960, odds are it was heated by a floor furnace — a steel grate set into the hallway or living room floor. When central heating arrived, the furnace came out, and what went back in was usually whatever the handyman had on the truck: a square of plywood, sometimes sheet metal, occasionally linoleum. Decades later, that patch is still there, telegraphing through the carpet in homes from <a href="../service-areas/anaheim.html">Anaheim</a> to <a href="../service-areas/santa-ana.html">Santa Ana</a> to <a href="../service-areas/fullerton.html">Fullerton</a>.</p>
<h2>Why the obvious fix looks wrong</h2>
<p>The tempting repair is to cut a neat rectangle of new oak and drop it in. It never looks right. The eye catches the four straight seams instantly, and new oak against 70-year-old oak reads like a bandage no matter the stain.</p>
<p>The correct repair is <em>weaving</em>: removing the cut board ends in a staggered pattern around the opening and lacing in replacement boards of matching width and species, so every new board ends on a different line — exactly like the original floor was laid. Done well, there are no seams to catch, because there is no rectangle.</p>
<h2>The wood and the color</h2>
<p>Matching matters as much as weaving. We keep salvaged old-growth oak for exactly this purpose — reclaimed strip flooring with the same tight grain and patina as what's already in the floor. Then stain gets blended on site, test patches compared in the room's own light, until the repair and the original agree. It's the same custom color work we do in the estate homes of <a href="../service-areas/villa-park.html">Villa Park</a> and <a href="../service-areas/yorba-linda.html">Yorba Linda</a>, applied to a humble hallway.</p>
<p>A woven furnace patch is usually done alongside a full refinish (<a href="under-the-carpet-north-orange-county.html">here's what that involves</a> in a typical mid-century tract), so the whole floor cures to one uniform surface. Clients regularly tell us they can no longer find the patch themselves — which is the entire point.</p>
<p>Got a mystery square in your hallway? Send us a photo or book a free onsite estimate, and we'll tell you exactly what weaving it will take.</p>`,
  },
  {
    slug: "wood-stairs-luxury-homes",
    title: "Wood Stairs: The Detail That Finishes a Luxury Home",
    date: "2026-01-14",
    dateLabel: "January 14, 2026",
    hero: "photo-1777811146533-495d67756f49",
    excerpt: "In the estate homes of Villa Park and Yorba Linda, the staircase is the first thing guests see and the hardest-working wood in the house. Getting it right is a different craft than flooring.",
    related: ["engineered-vs-solid-south-orange-county", "refinishing-historic-orange-county-homes", "refinish-hardwood-before-selling-home"],
    body: `
<p>Walk into an estate home in <a href="../service-areas/villa-park.html">Villa Park</a> or <a href="../service-areas/yorba-linda.html">Yorba Linda</a> and the staircase is usually the first thing you see — often before you've noticed the floors at all. It's also the hardest-working wood surface in the house: every trip up or down concentrates weight on a few inches of tread nosing.</p>
<h2>Why stairs are a different craft</h2>
<p>Flooring is a field; stairs are joinery. Treads must be milled to exact depth with a returned nosing, risers scribed to walls that are never quite plumb, and every piece finished to match floors it physically touches at both ends. A staircase that's a half-shade off from the landing above it will bother you every day for twenty years. This is why we finish stair parts and adjoining floors from the same stain batch, blended on site.</p>
<h2>The carpet-to-wood conversion</h2>
<p>The most common stair project in the county's hillside neighborhoods — <a href="../service-areas/anaheim.html">Anaheim Hills</a>, <a href="../service-areas/brea.html">Brea's</a> Carbon Canyon, the view lots of <a href="../service-areas/newport-beach.html">Newport Coast</a> — is converting carpeted stairs to hardwood. Under the carpet is almost always construction-grade material never meant to be seen, so this is replacement, not refinishing: new oak treads and painted or matching risers, built over the existing stringers.</p>
<p>Budget-wise, converting a straight flight is one of the highest-impact upgrades per square foot in the house. Real estate agents in <a href="../service-areas/irvine.html">Irvine</a> and Newport tell us the same thing our clients do: buyers remember the staircase.</p>
<h2>Rails, too</h2>
<p>A new handrail or a refinished existing one completes the picture — and matching a rail's stain to treads that get ten times the UV exposure is exactly the kind of color problem our on-site blending exists to solve.</p>
<p>If your stairs are wearing carpet from 1994, we'd love to show you what's possible. Estimates are free, onsite, and in writing.</p>`,
  },
  {
    slug: "pet-stains-hardwood-floor-repair",
    title: "Pet Stains on Hardwood: What Can Be Saved (and What Can't)",
    date: "2025-12-03",
    dateLabel: "December 3, 2025",
    hero: "photo-1505693416388-ac5ce068fe85",
    excerpt: "Dog accidents, cat urine, and years of tracked-in grit — the most common floor damage we see in Orange County family homes, and the repair playbook we use block by block.",
    related: ["water-damage-hardwood-restoration", "under-the-carpet-north-orange-county"],
    body: `
<p>Pet damage is the reason half the refinishing calls in <a href="../service-areas/westminster.html">Westminster</a> and <a href="../service-areas/garden-grove.html">Garden Grove</a> start with an apology. Owners assume the floor is ruined. Usually it isn't — but the difference between a saveable stain and a board that must be replaced comes down to how long moisture sat on the wood and how deep it penetrated.</p>
<h2>Surface stains vs. deep damage</h2>
<p>A fresh accident on a well-finished floor often sands out completely. Urine that sat for weeks before anyone noticed may have wicked into the end grain and left a gray shadow that stain alone won't hide — that board gets swapped. We see this pattern constantly in the 1960s tracts of <a href="../service-areas/cypress.html">Cypress</a>, <a href="../service-areas/la-palma.html">La Palma</a>, and <a href="../service-areas/stanton.html">Stanton</a>, where carpet hid the problem for years.</p>
<h2>The chlorine-pool problem</h2>
<p>Homes near pools — common in <a href="../service-areas/los-alamitos.html">Los Alamitos</a>, <a href="../service-areas/seal-beach.html">Seal Beach</a>, and the inland valleys of <a href="../service-areas/fountain-valley.html">Fountain Valley</a> — get a different kind of pet-adjacent damage: tracked pool water that bleaches finish and leaves white rings around doorways. A full refinish with a harder-wearing top coat fixes it; waiting until the wood itself has grayed costs more.</p>
<h2>Repair without replacing the whole floor</h2>
<p>Our approach in family homes across <a href="../service-areas/santa-ana.html">Santa Ana</a>, <a href="../service-areas/irvine.html">Irvine</a>, and <a href="../service-areas/costa-mesa.html">Costa Mesa</a> is surgical: replace only the boards that won't take stain, blend the repair into the field, then refinish the room as one surface. Clients in <a href="../service-areas/huntington-beach.html">Huntington Beach</a> with dogs and sandy feet get the same matte, scratch-forgiving finish we spec for coastal homes — because the pets aren't going anywhere, and neither is the sand.</p>
<p>Send us a photo of the damage or book a free onsite visit. We'll tell you honestly whether you're looking at a refinish, a partial board replacement, or both — in writing, before we start.</p>`,
  },
  {
    slug: "parquet-flooring-repair-orange-county",
    title: "Parquet Flooring in Orange County: Repair, Replace, and Refinish",
    date: "2025-11-14",
    dateLabel: "November 14, 2025",
    hero: "photo-1761053133165-0f3acdaf1770",
    excerpt: "Oak parquet was the entry-floor fashion of the 1960s and '70s — and most flooring companies no longer know how to repair it. Here's how we do.",
    related: ["refinishing-historic-orange-county-homes", "under-the-carpet-north-orange-county"],
    body: `
<p>Walk into a 1960s home in <a href="../service-areas/fountain-valley.html">Fountain Valley</a> or the early neighborhoods of <a href="../service-areas/mission-viejo.html">Mission Viejo</a> and you'll often find oak parquet in the entry and hallway — small tiles laid in a basketweave or herringbone pattern that was considered modern at the time. Fifty years later, most of it is still there. Most flooring contractors won't touch it.</p>
<h2>Why parquet is different</h2>
<p>Parquet isn't wide plank — it's hundreds of small pieces, each glued or nailed individually. A drum sander operated like a standard floor will tear edges and leave chatter marks across the pattern. We use multi-directional sanding passes, hand-scrape tight corners, and replace individual tiles rather than cutting out whole sections when a few pieces have failed.</p>
<h2>Where we see it most</h2>
<p>Beyond Fountain Valley and Mission Viejo, parquet entries turn up in <a href="../service-areas/santa-ana.html">Santa Ana's</a> Park Santiago tracts, 1970s builds in <a href="../service-areas/fullerton.html">Fullerton's</a> Sunny Hills, and the postwar streets of <a href="../service-areas/brea.html">Brea</a> and <a href="../service-areas/cypress.html">Cypress</a>. In <a href="../service-areas/los-alamitos.html">Los Alamitos</a> and <a href="../service-areas/westminster.html">Westminster</a>, parquet often transitions to strip oak in the living room — two formats, one refinish schedule, matched stain throughout.</p>
<h2>When replacement makes sense</h2>
<p>If more than about thirty percent of the tiles are loose, cupped, or missing, a full replacement in the same pattern is sometimes cleaner than chasing individual failures. We keep vintage parquet stock for patch jobs in <a href="../service-areas/garden-grove.html">Garden Grove</a> and across North County, so even a repair doesn't mean settling for a visible mismatch.</p>
<p>Not sure what you have under the vinyl or carpet? Lift a corner and send a photo — or we'll come out and tell you on the spot.</p>`,
  },
  {
    slug: "hardwood-kitchen-floors-california",
    title: "Hardwood in the Kitchen: Worth It in Southern California?",
    date: "2025-10-22",
    dateLabel: "October 22, 2025",
    hero: "photo-1556912167-f556f1f39fdf",
    excerpt: "Every showroom warns against wood in kitchens. Homeowners in Laguna Beach, Newport, and Tustin Legacy keep choosing it anyway — here's why, and how to do it right.",
    related: ["engineered-vs-solid-south-orange-county", "water-damage-hardwood-restoration"],
    body: `
<p>Tile and LVP dominate kitchen showrooms for a reason: water happens. But the warmest kitchens we work in — the ones that feel like rooms, not laboratories — almost all have wood underfoot. That choice shows up in remodels across <a href="../service-areas/laguna-beach.html">Laguna Beach</a>, <a href="../service-areas/newport-beach.html">Newport Beach</a>, and the new builds of <a href="../service-areas/tustin.html">Tustin Legacy</a>, where owners want the kitchen to flow visually into the rest of the house.</p>
<h2>Engineered over slab — non-negotiable</h2>
<p>Most OC kitchens sit on concrete. In <a href="../service-areas/aliso-viejo.html">Aliso Viejo</a>, <a href="../service-areas/lake-forest.html">Lake Forest</a>, and <a href="../service-areas/irvine.html">Irvine</a>, that means engineered hardwood with a proper moisture barrier and flexible adhesive — not solid nail-down, not floating without acclimation. We moisture-test every slab before a board leaves the truck.</p>
<h2>Matching existing floors</h2>
<p>The harder problem is color. A kitchen addition in a 1947 ranch in <a href="../service-areas/costa-mesa.html">Costa Mesa</a> or <a href="../service-areas/mission-viejo.html">Mission Viejo</a> needs new wood that matches seventy-year-old oak in the adjacent hallway — our color specialist blends stain on site until the threshold disappears. Same process in <a href="../service-areas/dana-point.html">Dana Point</a> bluff homes where the kitchen opens to a great room over continuous plank.</p>
<h2>Finish for real life</h2>
<p>Kitchen floors need a finish that handles spills, dropped pans, and dishwater splash without showing every incident. We use two-component poly or hardwax oil with an extra coat at the sink and range — and we tell <a href="../service-areas/huntington-beach.html">Huntington Beach</a> clients the same thing we tell everyone: wipe standing water, use mats at the sink, and the floor will outlast the appliances.</p>
<p>Considering wood in a kitchen remodel? Bring us your floor plan — we'll spec the right product and show you a stain match before you commit.</p>`,
  },
  {
    slug: "refinish-hardwood-before-selling-home",
    title: "Should You Refinish Hardwood Before Selling? An Orange County Agent's Guide",
    date: "2025-09-08",
    dateLabel: "September 8, 2025",
    hero: "photo-1600210492486-724fe5c67fb0",
    excerpt: "The floors helped sell the house — we hear it constantly. What refinishing actually returns in OC's mid-century and estate markets, city by city.",
    related: ["under-the-carpet-north-orange-county", "wood-stairs-luxury-homes"],
    body: `
<p>Real estate agents call us before listing photos more often than sellers call us for themselves — because in Orange County's competitive markets, tired floors photograph badly and buyers subtract replacement cost before they've finished the walk-through. Refinishing before listing is one of the highest-ROI prep jobs we know, and it shows up in sale stories from <a href="../service-areas/yorba-linda.html">Yorba Linda</a> to <a href="../service-areas/laguna-niguel.html">Laguna Niguel</a>.</p>
<h2>Mid-century tracts: carpet off, offer up</h2>
<p>In <a href="../service-areas/anaheim.html">Anaheim</a>, <a href="../service-areas/placentia.html">Placentia</a>, and <a href="../service-areas/brea.html">Brea</a>, the playbook is consistent: pull carpet, refinish the original oak, repair the floor-heater patch, and stage with rugs rather than wall-to-wall. Buyers in these markets expect wood; carpet reads as hiding a problem. A three-day refinish in <a href="../service-areas/fullerton.html">Fullerton</a> or <a href="../service-areas/orange.html">Orange</a> costs a fraction of what buyers mentally deduct for "needs new floors."</p>
<h2>Estate markets</h2>
<p><a href="../service-areas/villa-park.html">Villa Park</a> and <a href="../service-areas/yorba-linda.html">Yorba Linda</a> listings compete on finish quality — wide plank, consistent stain, staircases that match. <a href="../service-areas/rancho-santa-margarita.html">Rancho Santa Margarita</a> and <a href="../service-areas/lake-forest.html">Lake Forest</a> sellers often refinish the original 1990s install rather than replace; the wood is fine, the finish is just tired. In <a href="../service-areas/mission-viejo.html">Mission Viejo</a>, agents tell us gleaming entry parquet and oak hallways are what buyers remember after seeing twelve houses the same afternoon.</p>
<h2>Timeline and cost</h2>
<p>Most pre-listing refinish jobs take three to five days plus cure time before furniture goes back. We work around photographer schedules across the county — <a href="../service-areas/laguna-niguel.html">Laguna Niguel</a> to <a href="../service-areas/anaheim.html">Anaheim</a> — and leave a written bid with no upsell pressure. If the floor can't be saved, we'll say so; if a recoat is enough, we'll say that too.</p>
<p>Listing in the next sixty days? Call before the photographer — not after.</p>`,
  },
  {
    slug: "water-damage-hardwood-restoration",
    title: "Water Damage on Hardwood Floors: Dry-Out, Repair, and When to Replace",
    date: "2025-08-19",
    dateLabel: "August 19, 2025",
    hero: "photo-1774215915498-26022d889b34",
    excerpt: "Slab leaks, dishwasher failures, and coastal humidity — how we assess water-damaged wood floors and what recovery actually looks like in OC homes.",
    related: ["pet-stains-hardwood-floor-repair", "wood-floors-coastal-orange-county"],
    body: `
<p>Water damage calls spike after every heavy season — and in coastal cities like <a href="../service-areas/huntington-beach.html">Huntington Beach</a>, <a href="../service-areas/seal-beach.html">Seal Beach</a>, and <a href="../service-areas/dana-point.html">Dana Point</a>, slow leaks from marine humidity and failing window seals do quiet damage year-round. The first forty-eight hours after a flood determine whether you're refinishing or replacing.</p>
<h2>Assessing cupping and crowning</h2>
<p>When boards absorb moisture, edges curl up (cupping) or centers rise (crowning). Mild cupping often flattens as the floor dries — we measure moisture content across the field before recommending anything. Severe cupping in a <a href="../service-areas/san-clemente.html">San Clemente</a> cottage or <a href="../service-areas/laguna-beach.html">Laguna Beach</a> canyon home may require targeted board replacement before a full sand.</p>
<h2>Slab leaks in slab-built cities</h2>
<p>Concrete slab leaks are endemic in 1970s–90s builds across <a href="../service-areas/newport-beach.html">Newport Beach</a>, <a href="../service-areas/costa-mesa.html">Costa Mesa</a>, and inland tracts. Water wicks up through engineered flooring and leaves dark lines at seams. Sometimes the wear layer delaminates and the fix is a partial reinstall after the plumber finishes — not a refinish. We coordinate timing so you're not paying floor crew to come twice.</p>
<h2>After the dry-out</h2>
<p>Once moisture readings stabilize — usually one to three weeks — we repair swollen boards, weave in replacements, and refinish the affected rooms as a unit so color matches. Owners in <a href="../service-areas/los-alamitos.html">Los Alamitos</a> and <a href="../service-areas/westminster.html">Westminster</a> with older raised-foundation homes often fare better: solid plank dries more predictably than engineered over slab, and has more material to sand if the surface roughens.</p>
<p>Dealing with active or recent water damage? Don't sand until it's dry. Call us for a moisture assessment — we'll tell you the recovery path in writing.</p>`,
  },
  {
    slug: "choosing-hardwood-stain-color",
    title: "How to Choose a Hardwood Stain Color That Works in Your Home",
    date: "2025-07-25",
    dateLabel: "July 25, 2025",
    hero: "photo-1611072337226-1140ab367200",
    excerpt: "Light, medium, or dark — the stain decision affects every room tied to your floor. How we blend custom samples on site across Orange County's wildly different housing styles.",
    related: ["refinishing-historic-orange-county-homes", "hardwood-kitchen-floors-california"],
    body: `
<p>Stain is the decision owners agonize over most — and the one most likely to go wrong if chosen from a brochure instead of the floor itself. Light in a <a href="../service-areas/newport-beach.html">Newport Beach</a> great room with floor-to-ceiling glass reads completely different than light in a bungalow in <a href="../service-areas/orange.html">Old Towne Orange</a>. We blend every stain on site, in your light, against your walls.</p>
<h2>What your architecture suggests</h2>
<p>1920s–40s homes in <a href="../service-areas/san-juan-capistrano.html">San Juan Capistrano</a>, <a href="../service-areas/tustin.html">Old Town Tustin</a>, and <a href="../service-areas/santa-ana.html">Santa Ana's</a> historic districts usually want warm medium tones that respect original character — not grey-washed trends that fight the trim. Estate homes in <a href="../service-areas/yorba-linda.html">Yorba Linda</a> and <a href="../service-areas/villa-park.html">Villa Park</a> often go wider and lighter: European white oak, matte finish, minimal yellow undertone.</p>
<h2>Matching existing wood</h2>
<p>Kitchen and addition projects in <a href="../service-areas/laguna-hills.html">Laguna Hills</a>, <a href="../service-areas/placentia.html">Placentia</a>, and <a href="../service-areas/anaheim.html">Anaheim</a> require custom blends — our color specialist mixes small batches until the new wood disappears into the old at the threshold. This is not a stock color from a chart; it's four or five stains combined until the match holds in both daylight and lamplight.</p>
<h2>Finishes that change the read</h2>
<p>Matte finishes in <a href="../service-areas/brea.html">Brea</a> hillside homes and <a href="../service-areas/laguna-hills.html">Nellie Gail Ranch</a> estates make the same stain read a shade lighter and hide micro-scratches. High gloss amplifies color and shows every footprint — fine in a formal dining room, punishing in a mudroom. We walk you through both on test patches before the crew starts.</p>
<p>Book a free estimate and ask for stain samples on your actual floor — not a sample board from the truck.</p>`,
  },
  {
    slug: "hoa-condo-hardwood-installation",
    title: "Hardwood Floors in HOA Communities: Sound Ratings, Approvals, and What to Expect",
    date: "2025-06-30",
    dateLabel: "June 30, 2025",
    hero: "photo-1607403219525-6c60fa4f20fa",
    excerpt: "Laguna Woods, Irvine condos, and Newport attached homes all come with rules. Here's how we navigate HOA approvals and install floors that pass inspection.",
    related: ["engineered-vs-solid-south-orange-county", "hardwood-kitchen-floors-california"],
    body: `
<p>Installing hardwood in an HOA community is a paperwork and physics problem before it's a design problem. <a href="../service-areas/laguna-woods.html">Laguna Woods Village</a> — one of the county's largest senior communities — has sound-transmission requirements that rule out most nail-down solid plank. <a href="../service-areas/irvine.html">Irvine</a> condo associations often require specific underlayment products and installation methods before they'll sign off.</p>
<h2>Sound ratings and floating systems</h2>
<p>Most HOAs mandate a minimum Impact Insulation Class (IIC) rating — meaning your floor can't transmit footfall noise to the unit below. That typically means a floating engineered system with acoustic underlayment, not glue-down directly to slab. We spec products that meet common OC HOA thresholds and provide documentation for your architectural review packet.</p>
<h2>Cities where we do this routinely</h2>
<p>Beyond Laguna Woods and Irvine, we handle HOA installs in <a href="../service-areas/aliso-viejo.html">Aliso Viejo</a> townhomes, <a href="../service-areas/lake-forest.html">Lake Forest</a> condos near the lake, and attached homes in <a href="../service-areas/newport-beach.html">Newport Beach</a> and <a href="../service-areas/costa-mesa.html">Costa Mesa</a>. <a href="../service-areas/mission-viejo.html">Mission Viejo</a> and <a href="../service-areas/laguna-niguel.html">Laguna Niguel</a> patio-home communities often have exterior noise and dust rules that affect how we schedule sanding — containment and hours matter.</p>
<h2>The approval timeline</h2>
<p>Plan three to six weeks from submission to approved install in most associations. We provide scope documents, product spec sheets, and contractor insurance on request — the package reviewers actually want, not a one-line bid. Rushing an unapproved install is how owners pay twice.</p>
<p>Live in an HOA and want wood floors? Send us your association's flooring guidelines — we'll tell you what's allowed before you spend a dollar.</p>`,
  },
  {
    slug: "central-orange-county-flooring-guide",
    title: "Central Orange County Flooring Guide: Orange, Santa Ana, Tustin & Beyond",
    date: "2025-05-18",
    dateLabel: "May 18, 2025",
    hero: "photo-1560184897-1ee3713708ee",
    excerpt: "The county's geographic heart holds its widest mix of housing — Victorian districts, 1950s tracts, and brand-new slab builds on the same map. A flooring guide for the middle of OC.",
    related: ["refinishing-historic-orange-county-homes", "under-the-carpet-north-orange-county"],
    body: `
<p>Central Orange County isn't one market — it's four eras stacked on top of each other. <a href="../service-areas/orange.html">Old Towne Orange</a> has Victorians from the 1900s. <a href="../service-areas/santa-ana.html">Santa Ana's</a> Floral Park has 1920s quarter-sawn oak. <a href="../service-areas/tustin.html">Tustin</a> has a walkable pre-war core and a brand-new Legacy district on the old air base. Surrounding tracts in <a href="../service-areas/westminster.html">Westminster</a>, <a href="../service-areas/garden-grove.html">Garden Grove</a>, and <a href="../service-areas/stanton.html">Stanton</a> are pure 1950s–60s ranch — oak under carpet, every time.</p>
<h2>Historic core: restore, don't replace</h2>
<p>In Orange, Santa Ana, and Old Town Tustin, the floor is often the most original thing left in the house. We measure remaining thickness, replace boards with salvaged stock, and finish with repairable coatings. Jumping straight to "install new hardwood" in a 1925 bungalow is almost always the wrong call — and the wrong budget.</p>
<h2>The tract belt: refinish economics</h2>
<p><a href="../service-areas/fountain-valley.html">Fountain Valley</a>, <a href="../service-areas/la-palma.html">La Palma</a>, Westminster, and Garden Grove are where refinish-for-value math works best: protected oak under decades of carpet, three-day turnaround, cost well below new install. <a href="../service-areas/irvine.html">Irvine</a> borders this zone but plays by different rules — slab-built villages where engineered product and moisture testing dominate.</p>
<h2>Choosing the right contractor for your zip code</h2>
<p>Central OC needs a company comfortable in both modes: museum-careful restoration on a Floral Park bungalow and fast, clean tract refinishing in Stanton the same week. We carry both skill sets, one crew roster, and forty years of bids in writing across every city in the middle of the map.</p>
<p>Not sure which category your home falls into? One free onsite visit settles it — <a href="../service-areas/orange.html">Orange</a> to <a href="../service-areas/irvine.html">Irvine</a>, we'll tell you what's under your floor and what it wants.</p>`,
  },
];

const postBySlug = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

/** Extract city pages linked in a post body for footer chips + SEO mesh */
const citiesInPostBody = (body) => {
  const slugs = [...body.matchAll(/service-areas\/([a-z0-9-]+)\.html/g)].map((m) => m[1]);
  return [...new Set(slugs)].map((s) => cityBySlug[s]).filter(Boolean);
};

/** Blog posts that link to a given city page (for city sidebar interlinking) */
const postsMentioningCity = (citySlug) =>
  POSTS.filter((p) => p.body.includes(`service-areas/${citySlug}.html`));

/* ══════════════════════════════════════════════════════════════
   SHARED LAYOUT
   ══════════════════════════════════════════════════════════════ */

// All generated pages live one level deep (service-areas/, blog/)
const shell = ({ title, description, canonical, jsonld, content }) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${DOMAIN}${canonical}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../css/styles.css" />
${jsonld ? `  <script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ""}</head>
<body>

  <header class="header" id="header">
    <a class="header__brand" href="../index.html" aria-label="Woodhaven Flooring — home">
      <svg class="header__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2"/>
        <path d="M32 8 v48 M20 14 v36 M44 14 v36 M12 24 v16 M52 24 v16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span class="header__wordmark">Woodhaven<em>Flooring</em></span>
    </a>

    <nav class="header__nav" aria-label="Primary">
      <a href="../index.html#services">Services</a>
      <a href="../index.html#process">Process</a>
      <a href="../reviews.html">Reviews</a>
      <a href="../service-areas/index.html">Service Areas</a>
      <a href="../blog/index.html">Blog</a>
    </nav>

    <div class="header__actions">
      <a class="header__phone" href="tel:+17145550198">(714) 555-0198</a>
      <a class="btn btn--outline header__cta" href="../index.html#estimate">Free Estimate</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </div>
  </header>

  <div class="menu" id="menu" aria-hidden="true">
    <div class="menu__bg"></div>
    <nav class="menu__nav" aria-label="Menu">
      <a href="../index.html#services" style="--i:0"><small>01</small>Services</a>
      <a href="../reviews.html" style="--i:1"><small>02</small>Reviews</a>
      <a href="../service-areas/index.html" style="--i:2"><small>03</small>Service Areas</a>
      <a href="../blog/index.html" style="--i:3"><small>04</small>Blog</a>
      <a href="../index.html#estimate" style="--i:4"><small>05</small>Free Estimate</a>
    </nav>
    <div class="menu__foot">
      <span>Serving Los Angeles, Long Beach &amp; Orange County — Since 1984</span>
      <span><a href="tel:+17145550198">(714) 555-0198</a></span>
    </div>
  </div>

  <main>
${content}
  </main>

  <footer class="footer">
    <div class="footer__top">
      <div class="footer__brand">
        <svg class="footer__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="1.5"/>
          <path d="M32 8 v48 M20 14 v36 M44 14 v36 M12 24 v16 M52 24 v16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <p>Woodhaven Flooring<br /><em>Installation · Refinishing · Restoration · Since 1984</em></p>
      </div>
      <nav class="footer__nav" aria-label="Footer">
        <a href="../index.html#services">Services</a>
        <a href="../reviews.html">Reviews</a>
        <a href="../service-areas/index.html">Service Areas</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../index.html#estimate">Free Estimate</a>
      </nav>
    </div>
    <div class="footer__bottom">
      <span>© 2026 Woodhaven Flooring — Los Angeles, Long Beach &amp; Orange County</span>
      <span>Design concept · Photography via <a href="https://unsplash.com" rel="noopener">Unsplash</a></span>
    </div>
  </footer>

  <script src="../js/main.js"></script>
</body>
</html>
`;

/* ══════════════════════════════════════════════════════════════
   CITY PAGES
   ══════════════════════════════════════════════════════════════ */

const cityPage = (city, index) => {
  const hero = CITY_IMAGES[index % CITY_IMAGES.length];
  const relatedPosts = postsMentioningCity(city.slug);
  const primaryPost = relatedPosts[0] || postBySlug[city.post];
  const blogLinks = (relatedPosts.length ? relatedPosts : [postBySlug[city.post]])
    .slice(0, 4)
    .map(
      (p) =>
        `<p style="font-size:0.9rem;color:var(--cream-dim);line-height:1.6;margin-bottom:0.75rem;"><a href="../blog/${p.slug}.html" style="color:var(--brass-soft);">${p.title.split(":")[0]}</a></p>`
    )
    .join("");
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Hardwood floor installation, refinishing, restoration and repair",
    provider: {
      "@type": "LocalBusiness",
      name: "Woodhaven Flooring",
      telephone: "+1-714-555-0198",
      url: DOMAIN,
    },
    areaServed: { "@type": "City", name: `${city.name}, CA` },
  };

  const content = `
    <section class="subhero">
      <div class="subhero__media"><img src="${img(hero, 2000)}" alt="Hardwood flooring in a ${city.name}, California home" /></div>
      <div class="subhero__veil"></div>
      <div class="subhero__content">
        <p class="crumbs"><a href="../index.html">Home</a><span>/</span><a href="index.html">Service Areas</a><span>/</span>${city.name}</p>
        <h1>Hardwood Flooring in <em>${city.name}, California</em></h1>
        <p class="subhero__tag">${city.tagline}</p>
      </div>
    </section>

    <section class="citypage">
      <div class="citypage__grid">
        <div class="prose reveal">
          <p>${city.p1}</p>
          <p>${city.p2}</p>

          <h2>What we do in ${city.name}</h2>
          <ul>
            <li><strong>Refinishing</strong> — four sanding passes, custom stain blended on site, two to four finish coats.</li>
            <li><strong>Installation</strong> — solid and engineered hardwood, moisture-tested and laid by our own crews.</li>
            <li><strong>Restoration</strong> — vintage and thin-sawn floors other companies turn away.</li>
            <li><strong>Repair</strong> — floor-heater patches, pet stains, and water damage, woven in invisibly.</li>
            <li><strong>Wood stairs</strong> — treads, risers and rails finished to match the floors they meet.</li>
          </ul>

          <h2>Straight answers, written bids</h2>
          <p>Every ${city.name} project starts with a free onsite estimate — usually within a day of your call. You get a firm price in writing, an honest read on what your floor can take, and a crew that has been doing this since 1984. Read more about <a href="../blog/${primaryPost.slug}.html">${primaryPost.title.toLowerCase().includes("guide") ? "our approach to homes like yours" : "homes like yours on our blog"}</a>, or see <a href="../reviews.html">what clients across the county say</a>.</p>
        </div>

        <aside>
          <div class="sidecard sidecard--cta reveal">
            <h3>Free onsite estimate in ${city.name}</h3>
            <p>Same-day visits are often available. The price we quote is the price you pay.</p>
            <a class="btn btn--solid" href="../index.html#estimate">Request an estimate</a>
            <a class="sidecard__phone" href="tel:+17145550198">(714) 555-0198</a>
          </div>
          <div class="sidecard reveal">
            <h3>${city.name} neighborhoods we serve</h3>
            <ul class="chiplist">${city.hoods.map((h) => `<li class="chip">${h}</li>`).join("")}</ul>
          </div>
          <div class="sidecard reveal">
            <h3>Nearby service areas</h3>
            <ul class="chiplist">${city.nearby.map((n) => `<li><a class="chip" href="${n}.html">${cityBySlug[n].name}</a></li>`).join("")}</ul>
          </div>
          <div class="sidecard reveal">
            <h3>From the blog</h3>
            ${blogLinks}
          </div>
        </aside>
      </div>
    </section>`;

  return shell({
    title: `Hardwood Floor Refinishing & Installation in ${city.name}, CA | Woodhaven Flooring`,
    description: `Hardwood floor refinishing, installation, restoration & repair in ${city.name}, CA. ${city.tagline} Free onsite estimates — call (714) 555-0198.`,
    canonical: `/service-areas/${city.slug}.html`,
    jsonld,
    content,
  });
};

/* ══════════════════════════════════════════════════════════════
   SERVICE AREAS HUB
   ══════════════════════════════════════════════════════════════ */

const REGIONS = ["North Orange County", "Central Orange County", "Coastal Orange County", "South Orange County"];

const hubPage = () => {
  const groups = REGIONS.map((region) => {
    const cards = CITIES.filter((c) => c.region === region)
      .map(
        (c) => `        <a class="hubcard reveal" href="${c.slug}.html">
          <h3>${c.name}</h3>
          <p>${c.tagline}</p>
        </a>`
      )
      .join("\n");
    return `      <div class="hubgroup">
        <h2>${region}</h2>
        <div class="hubgrid">
${cards}
        </div>
      </div>`;
  }).join("\n");

  const content = `
    <section class="subhero">
      <div class="subhero__media"><img src="${img("photo-1761053130711-2515ef532bb5", 2400)}" alt="Herringbone hardwood floor in warm light" /></div>
      <div class="subhero__veil"></div>
      <div class="subhero__content">
        <p class="crumbs"><a href="../index.html">Home</a><span>/</span>Service Areas</p>
        <h1>Hardwood Flooring Across <em>Every City in Orange County</em></h1>
        <p class="subhero__tag">All 34 incorporated cities, from the historic districts of North County to the newest slab-built neighborhoods of South County — plus Long Beach and greater Los Angeles. Find your city below.</p>
      </div>
    </section>

    <section class="hub">
      <div class="hub__inner">
${groups}
      </div>
    </section>`;

  return shell({
    title: "Orange County Service Areas — Hardwood Flooring in All 34 Cities | Woodhaven Flooring",
    description: "Woodhaven Flooring installs, refinishes and restores hardwood floors in every Orange County city — Anaheim to Yorba Linda. Find your city and request a free onsite estimate.",
    canonical: "/service-areas/index.html",
    jsonld: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Woodhaven Flooring Orange County service areas",
      itemListElement: CITIES.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${c.name}, CA`,
        url: `${DOMAIN}/service-areas/${c.slug}.html`,
      })),
    },
    content,
  });
};

/* ══════════════════════════════════════════════════════════════
   BLOG
   ══════════════════════════════════════════════════════════════ */

const postPage = (post) => {
  const related = post.related.map((slug) => postBySlug[slug]);
  const citiesLinked = citiesInPostBody(post.body);

  const content = `
    <section class="subhero">
      <div class="subhero__media"><img src="${img(post.hero, 2000)}" alt="${post.title}" /></div>
      <div class="subhero__veil"></div>
      <div class="subhero__content">
        <p class="crumbs"><a href="../index.html">Home</a><span>/</span><a href="index.html">Blog</a><span>/</span>Article</p>
        <h1>${post.title}</h1>
      </div>
    </section>

    <article class="post">
      <div class="post__inner">
        <p class="post__meta">${post.dateLabel} · Woodhaven Flooring Journal</p>
        <div class="prose">${post.body}
        </div>
        <div class="post__footer">
          <h3>Service areas mentioned</h3>
          <ul class="chiplist">${citiesLinked.map((c) => `<li><a class="chip" href="../service-areas/${c.slug}.html">${c.name}</a></li>`).join("")}</ul>
        </div>
        <div class="post__footer">
          <h3>Further reading</h3>
          <ul class="chiplist">${related.map((r) => `<li><a class="chip" href="${r.slug}.html">${r.title.split(":")[0]}</a></li>`).join("")}</ul>
        </div>
      </div>
    </article>`;

  return shell({
    title: `${post.title} | Woodhaven Flooring Journal`,
    description: post.excerpt,
    canonical: `/blog/${post.slug}.html`,
    jsonld: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: { "@type": "Organization", name: "Woodhaven Flooring" },
      publisher: { "@type": "Organization", name: "Woodhaven Flooring" },
      mainEntityOfPage: `${DOMAIN}/blog/${post.slug}.html`,
    },
    content,
  });
};

const blogIndexPage = () => {
  const cards = POSTS.map(
    (p) => `        <a class="postcard reveal" href="${p.slug}.html">
          <div class="postcard__media"><img src="${img(p.hero, 1200)}" alt="${p.title}" loading="lazy" /></div>
          <div class="postcard__body">
            <small>${p.dateLabel}</small>
            <h3>${p.title}</h3>
            <p>${p.excerpt}</p>
          </div>
        </a>`
  ).join("\n");

  const content = `
    <section class="subhero">
      <div class="subhero__media"><img src="${img("photo-1611072337226-1140ab367200", 2400)}" alt="Light oak plank grain, sanded smooth" /></div>
      <div class="subhero__veil"></div>
      <div class="subhero__content">
        <p class="crumbs"><a href="../index.html">Home</a><span>/</span>Blog</p>
        <h1>The Woodhaven <em>Journal</em></h1>
        <p class="subhero__tag">Field notes from four decades of hardwood work across Orange County — what we find under the carpet, how the coast treats a finish, and why honest answers make better floors.</p>
      </div>
    </section>

    <section class="bloglist">
      <div class="bloglist__grid">
${cards}
      </div>
    </section>`;

  return shell({
    title: "Blog — Hardwood Flooring Guides for Orange County | Woodhaven Flooring",
    description: "Hardwood flooring guides from Woodhaven Flooring — refinishing historic homes, coastal floor care, engineered vs. solid wood, and repair craft, across Orange County.",
    canonical: "/blog/index.html",
    content,
  });
};

/* ══════════════════════════════════════════════════════════════
   SITEMAP + ROBOTS
   ══════════════════════════════════════════════════════════════ */

const sitemap = () => {
  const urls = [
    "/index.html",
    "/reviews.html",
    "/service-areas/index.html",
    ...CITIES.map((c) => `/service-areas/${c.slug}.html`),
    "/blog/index.html",
    ...POSTS.map((p) => `/blog/${p.slug}.html`),
  ];
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${DOMAIN}${u}</loc>
    <lastmod>${TODAY}</lastmod>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
};

const robots = () => `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;

/* ══════════════════════════════════════════════════════════════
   WRITE FILES
   ══════════════════════════════════════════════════════════════ */

const root = __dirname;
fs.mkdirSync(path.join(root, "service-areas"), { recursive: true });
fs.mkdirSync(path.join(root, "blog"), { recursive: true });

let count = 0;
const write = (rel, html) => {
  fs.writeFileSync(path.join(root, rel), html, "utf8");
  count++;
  console.log("wrote", rel);
};

CITIES.forEach((c, i) => write(path.join("service-areas", `${c.slug}.html`), cityPage(c, i)));
write(path.join("service-areas", "index.html"), hubPage());
POSTS.forEach((p) => write(path.join("blog", `${p.slug}.html`), postPage(p)));
write(path.join("blog", "index.html"), blogIndexPage());
write("sitemap.xml", sitemap());
write("robots.txt", robots());

console.log(`\nDone — ${count} files generated (${CITIES.length} city pages, ${POSTS.length} blog posts, hub, blog index, sitemap, robots).`);
