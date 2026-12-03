/**
 * Unique, uncommon, scenario-based technical interview questions & answers
 * for UI/UX Design, Digital Marketing, Healthcare (Medical Coding/Billing), CRM & Automation.
 * 10 bespoke questions per course.
 */

export const DESIGN_MARKETING_HEALTH_CRM_INTERVIEW_QA = {
  figma: [
    {
      q: "Why do **Component Properties (Boolean / Text / Instance Swap)** in Figma replace maintaining 48 redundant Variants cleanly?",
      a: "Building variants for every combination (`icon-left + badge + dark + hover + size`) creates exponential maintenance bloat (`4 x 3 x 2 x 2 = 48` variants). Exposing Text, Boolean visibility, and Instance Swap properties cuts variants down to pure structural states while slashing file RAM.",
    },
    {
      q: "What breaks developer CSS handoff if designers mix **Groups (`Cmd+G`)** instead of **Frames (`F`) + Auto Layout (`Shift+A`)**?",
      a: "Groups shrink-wrap elements purely geometrically with no padding, constraints, clipping, or flexbox properties! Auto Layout Frames map directly 1-to-1 to CSS Flexbox (`gap`, `padding`, `flex-direction`, `fill-container`), letting developers implement responsive layouts accurately.",
    },
    {
      q: "How do **Figma Variables (Design Tokens)** enable instant Light/Dark Mode and Brand Theme switching across 50 screens without duplicating components?",
      a: "Semantic color Variables (`bg/surface`, `text/primary`) map across Modes (`Light` vs `Dark` or `Brand A` vs `Brand B`). Applying the Mode toggle at the Frame level flips the entire screen's theme instantaneously and exports 1:1 to CSS/Tailwind tokens.",
    },
    {
      q: "Why does setting **`Fixed width`** inside an Auto Layout child break responsive mobile resizing—and when should you choose **`Hug`** vs **`Fill container`**?",
      a: "`Fixed` locks pixel width regardless of screen size, causing text overflow or dead whitespace on mobile. Use `Fill container` for cards/inputs stretching across grid columns, and `Hug contents` on pills/buttons resizing dynamically around labels.",
    },
    {
      q: "How does **WCAG 2.1 AA Contrast Ratio (`4.5:1` body text, `3:1` large text/UI controls)** catch sleek-looking light-gray-on-mint buttons before QA rejects them?",
      a: "Soft pastel mint/gray text often scores `< 2.8:1` contrast, failing accessibility readability outdoors and for low-vision users. Always validate text/icon pairs in contrast checkers and darken emerald/zinc shades intentionally for accessibility.",
    },
    {
      q: "What is the key UX difference between **Constraints** (Pin Left/Right/Scale) vs **Auto Layout**?",
      a: "Constraints anchor absolute-positioned children (like a floating close `X` icon or badge pinned top-right with `Absolute Position` inside Auto Layout) relative to a fixed container edge, whereas Auto Layout flows siblings dynamically without overlapping.",
    },
    {
      q: "Why do clickable Prototypes sometimes lose hover/toggle micro-interactions when navigating back—unless **Interactive Components** are built inside Variants?",
      a: "Screen-to-screen Prototype wires duplicate whole artboards rapidly (`n^2` spaghetti lines). Interactive Components encapsulate `Default -> Hover -> Active` transitions inside the reusable Component Set itself across every page.",
    },
    {
      q: "When designing responsive Forms/Tables, why is designing the **Empty State, Error State, Loading Skeleton, and Long-Name Edge Case** critical in design interviews?",
      a: "Real apps break when a Tamil/German user's name wraps 3 lines, search returns 0 results, or slow 4G hangs! Senior UX interviewers look specifically for non-happy-path state completeness.",
    },
    {
      q: "What is **Hick's Law** vs **Fitts's Law**—and how does Fitts's Law justify sticky bottom CTA bars on mobile ecommerce?",
      a: "Hick's Law warns that too many choices increase decision paralysis; Fitts's Law states target acquisition time depends on distance and button size—making thumb-zone `48px+` bottom mobile CTAs dramatically convert better than tiny top-right links.",
    },
    {
      q: "Why should designers avoid detaching library Components (`Detach Instance`) mid-sprint?",
      a: "Detaching breaks upstream Design System updates forever—turning global typography, spacing, and color updates into tedious manual hunt-and-fix edits across dozens of screens.",
    },
  ],
  photoshop: [
    {
      q: "Why is converting images into **Smart Objects** before scaling down and back up or applying Gaussian Blur essential in commercial retouching?",
      a: "Raster layers permanently discard pixels the instant you shrink or apply filters destructively! Smart Objects preserve the original high-res source embedded non-destructively so filters (`Smart Filters`) and rescaling remain editable endlessly.",
    },
    {
      q: "How does **Frequency Separation** retouch skin blemishes cleanly WITHOUT turning faces into blurry plastic?",
      a: "Frequency Separation splits an image into **Low Frequency** (smooth color/tone transitions via Gaussian Blur) and **High Frequency** (crisp skin pores/hair texture via Apply Image Subtract)—letting you smooth blotches on the color layer while preserving 100% real pore texture.",
    },
    {
      q: "Why must you NEVER use the Eraser Tool (`E`) for background removal—and how do **Layer Masks (`White reveals, Black conceals`)** beat it?",
      a: "Erasing destroys pixels irreversibly. Painting black/white/gray on a Layer Mask hides backgrounds non-destructively so fringes, hair edges (`Select and Mask -> Refine Edge`), and shadows can be refined smoothly days later.",
    },
    {
      q: "What causes ugly posterization/banding lines in smooth gradient skies inside `8-bit` RGB—and how do `16-bit` mode + subtle noise/dither fix it?",
      a: "`8-bit` gives only `256` luminance steps per channel, creating visible stair-step bands across soft glows or studio backdrops. Switching to `16 Bits/Channel` (`65,536` steps) and enabling Dither / `1%` monochrome grain eliminates banding completely.",
    },
    {
      q: "When exporting ad banners for web vs brochures for commercial offset print, why do **sRGB** vs **CMYK (`300 DPI`)** mixes ruin neon brand greens?",
      a: "RGB screens emit glowing light with a much wider vibrant gamut than physical CMYK ink! Designing print posters in `sRGB` then converting carelessly turns neon cyan/greens dull muddy—always soft-proof CMYK (`View -> Proof Colors`) early for print jobs while exporting web assets strictly at `72–150 PPI sRGB`.",
    },
    {
      q: "How do **Adjustment Layers + Clipping Masks (`Alt+Click`)** isolate color grading strictly to one subject product without affecting the background?",
      a: "Unclipped Curves/Hue Adjustment Layers alter every layer underneath them. Clipping (`Ctrl+Alt+G`) locks the adjustment strictly onto the product layer immediately below it non-destructively.",
    },
    {
      q: "What is the subtle blending difference between **Opacity** vs **Fill** inside Layer Styles (especially with Drop Shadows / Outer Glows)?",
      a: "Lowering `Opacity` fades BOTH the shape's pixels AND its Layer Effects (`Drop Shadow`, `Stroke`). Lowering `Fill` down to `0%` hides the inner shape completely while keeping `Stroke`, `Bevel`, or `Shadow` at 100% crisp visibility!",
    },
    {
      q: "How does **Dodge & Burn** on a `50% Gray` layer set to `Soft Light` / `Overlay` sculpt studio portraits non-destructively?",
      a: "Painting softly with low-flow white/black brushes on a neutral `50% Gray` Soft Light layer contours highlights and shadows cleanly without touching original pixel luminance directly.",
    },
    {
      q: "Why does `Content-Aware Fill` or `Generative Fill` leave telltale repeating smudges near high-contrast edges unless sampled selectively?",
      a: "Default auto-sampling pulls unwanted background colors/textures into the selection; adjusting the **Sampling Brush / Rectangular Area** excludes conflicting edges for seamless object removal.",
    },
    {
      q: "What happens if a designer saves print deliverables with un-outlined custom fonts inside flat PSD vs PDF/X-1a?",
      a: "Printers lacking installed fonts substitute system Arial/Times unless text is embedded/converted to vector Shapes or exported cleanly as press-ready PDF.",
    },
  ],
  "graphic-design": [
    {
      q: "Why should **Brand Logos** ALWAYS be designed first as clean **Vector Shapes (`SVG/AI/EPS`)** in pure **Black & White**, never as raster PSD gradients?",
      a: "Raster logos pixelate when scaled onto 20-foot billboards, and gradient-reliant marks fail on single-color embroidery, embossed boxes, stamps, or favicons! Testing silhouette legibility in 1-color black-and-white guarantees versatility first.",
    },
    {
      q: "How does **60-30-10 Color Rule + Visual Hierarchy** prevent chaotic beginner flyers where every line screams at the exact same font weight?",
      a: "Assign `60%` calm neutral canvas, `30%` supporting structural surface, and `10%` high-contrast accent CTA—pairing clear 3-level typography scale (Hero Headline -> Subhead -> Scannable Body) so the eye reads in deliberate order within 2 seconds.",
    },
    {
      q: "What is the critical typographic difference between **Kerning**, **Tracking**, and **Leading**—and why does wide `ALL CAPS` tracking look polished while tight lowercase tracking collapses?",
      a: "**Kerning** adjusts individual awkward character pairs (`AV`, `To`); **Tracking** shifts uniform letter-spacing across a whole word (`+4%..+12%` makes uppercase eyebrows crisp, while excessive tracking ruins script/lowercase readability); **Leading** controls vertical line-height (`1.2` display vs `1.5` body).",
    },
    {
      q: "When preparing **Print Packaging / Flyers**, why does omitting **3mm Bleed & Safe Margins** produce ugly white slivers along edges?",
      a: "Mechanical paper guillotines drift `±1–2mm` while trimming stacked sheets. Extending backgrounds `3mm` past the Trim edge (**Bleed**) and keeping logos/text `5mm+` inside (**Safe Zone**) guarantees zero cut-off text or white edge flashes.",
    },
    {
      q: "How do **Gestalt Principles** (Proximity, Similarity, Figure-Ground) organize dense comparison brochures without messy grid boxes everywhere?",
      a: "Grouping related labels closer via tight whitespace (`Proximity`) eliminates redundant border boxes, letting users perceive clean card clusters effortlessly.",
    },
    {
      q: "Why does choosing **`Widows` & `Orphans`** cleanup matter on editorial layouts and pitch decks?",
      a: "Leaving a single lonely word dangling on the last line of a hero subtitle or paragraph breaks rhythm visually; balance line wraps intentionally (`~50–70` characters per line optimal measure).",
    },
    {
      q: "When picking font pairings, why do pairing two similar geometric sans fonts (`Montserrat` + `Poppins`) look accidental instead of contrasting cleanly?",
      a: "Near-identical fonts clash subtly rather than establishing contrast. Pair distinct classifications (`Serif` + clean `Geometric Sans`) OR stick strictly to one versatile superfamily across bold/regular weights.",
    },
    {
      q: "Why does `Overprint` vs `Knockout` affect fine black body text printed over colored print backgrounds?",
      a: "If tiny `9pt` black text knocks out a colored cyan/yellow plate and press plates shift `0.1mm`, white halos appear around letters! Setting `100% K` black text to **Overprint** prints crisp ink cleanly over background tint.",
    },
    {
      q: "What makes **Negative Space** logos (like FedEx arrow or hidden symbolism) memorable compared to literal clip-art collages?",
      a: "Simple geometric marks with clever negative-space dual meaning stay recognizable at `16px` app icons AND stick cognitively without visual clutter.",
    },
    {
      q: "How do you defend design revisions objectively to non-designer stakeholders instead of saying 'I like this font'?",
      a: "Tie every choice to user reading path, mobile legibility, brand recall, WCAG accessibility contrast, and conversion clarity on the primary CTA.",
    },
  ],
  canva: [
    {
      q: "Why do most Canva ads fail to look premium even when built from paid templates—and what 3 fixes elevate them instantly?",
      a: "Leaving default template mixed fonts, cramped zero-margin text touching edges, and low-contrast overlays looks generic. Enforce a strict 2-font **Brand Kit**, consistent `8px/16px` grid alignment (`Guides & Margins`), and subtle dark/light gradient scrims behind text over photos.",
    },
    {
      q: "When exporting carousel posts vs Print flyers vs crisp web icons from Canva, why do choosing **PNG vs PDF Print (`CMYK`) vs SVG** matter dramatically?",
      a: "JPG compresses sharp text edges into fuzzy artifacts (especially red/green text!); use **PNG** for crisp social graphics, **SVG** for scalable transparent vector logos, and **PDF Print (CMYK + Crop Marks & Bleed)** strictly for physical printing.",
    },
    {
      q: "How do **Canva Brand Kits + Styles + Magic Resize (Bulk Create)** save marketing teams 10+ hours/week across campaigns?",
      a: "Locking approved brand hex tokens, logo variants, and heading styles inside Brand Kit prevents rogue off-brand posts across interns, while Bulk Create binds CSV data rows directly into template variants cleanly.",
    },
    {
      q: "What breaks mobile LinkedIn/Instagram carousel readability even when the `1080x1350` Canva canvas looked fine on a 27-inch monitor?",
      a: "Tiny `14pt` body text or edge-to-edge elements get cropped by Instagram UI overlays or look unreadable on phones! Preview on mobile scale (`< 25%` zoom) and keep body fonts `>= 28–36pt` on `1080px` social canvases.",
    },
    {
      q: "How does Canva's **Layer Panel (`Position -> Layers`)** solve selecting overlapping transparent stickers and text boxes?",
      a: "Instead of dragging top elements out of the way clumsily, opening the Layers sidebar lets you lock backgrounds, group elements, and tweak exact z-order cleanly.",
    },
    {
      q: "Why should you avoid mixing 3+ unrelated illustration styles (e.g., 3D clay icons + flat line vectors + photoreal cutouts) in one deck?",
      a: "Visual style dissonance screams 'template collage'. Filter Canva Elements by creator/collection (`@creator`) so every icon shares matching stroke weight and lighting.",
    },
    {
      q: "How do **Frames vs Grids** behave differently inside Canva layouts?",
      a: "Grids lock cleanly to page proportions for multi-photo collages with adjustable uniform spacing, while Frames mask single images inside custom organic/device/letter cutouts.",
    },
    {
      q: "What licensing pitfall catches agencies using Canva Pro stock elements inside trademarked client **Logos**?",
      a: "Canva's content license strictly forbids registering Pro/Free stock illustrations/icons as official **Trademarks**! Custom brand logos must be original geometric shapes or custom vector illustrations.",
    },
    {
      q: "Why does `4:5 Portrait (1080x1350)` outperform `1:1 Square` on Instagram & LinkedIn feeds?",
      a: "Vertical `4:5` cards occupy ~25% more vertical mobile screen real estate during scroll, boosting thumb-stop rate and readability significantly.",
    },
    {
      q: "How do you create transparent-background cutout product creatives cleanly inside Canva for e-commerce banners?",
      a: "Use Background Remover -> refine edges -> add a subtle soft contact drop shadow *underneath* the product (`Shadows -> Drop / Glow`) matched to scene light direction so products look grounded rather than pasted stickers.",
    },
  ],
  seo: [
    {
      q: "Why can blocking low-value parameterized URLs (`/courses?sort=price`) via **`robots.txt` `Disallow`** STILL leave them indexed in Google Search—and how do `noindex` vs `rel='canonical'` behave differently?",
      a: "`robots.txt` prevents *crawling*, NOT indexing! If external sites link to a blocked URL, Google can index the naked URL blindly without ever reading `<meta name='robots' content='noindex'>` inside it! Use `noindex` (while allowing crawl) for pages you want dropped, and `rel='canonical'` to consolidate duplicate variations.",
    },
    {
      q: "What is **Keyword Cannibalization**—and why did consolidating `/study-abroad/ielts` + `/ielts-coaching-in-chennai` into ONE canonical page fix ranking split?",
      a: "When two URLs on the same domain target the exact same search intent, Google splits internal PageRank, backlinks, and CTR unpredictably between them so *neither* hits #1! Merging into one strong authoritative canonical URL (with 301 redirects from duplicates) consolidates signals cleanly.",
    },
    {
      q: "Why do client-rendered React SPAs (`useEffect(() => fetchCourses())`) hurt SEO compared to Next.js SSR / Static HTML—and how do you verify what Googlebot actually indexes?",
      a: "If `<h1>` and course content render empty (`Loading...`) in initial HTML until client JS + API calls finish, Googlebot places them in a delayed rendering queue or misses content on timeouts. Always check **`View Page Source` / Google Search Console `URL Inspection -> View Tested Page (HTML)`**, not Chrome DevTools Elements!",
    },
    {
      q: "How do **301 / 308 Permanent Redirects** behave differently from **302 Temporary** or client JS redirects during URL migrations (like changing `-courses-in-chennai` -> `-course-in-chennai`)?",
      a: "301/308 signals search engines permanently to transfer accumulated backlinks and canonical authority onto the new URL, whereas 302 keeps the old URL indexed as primary—and multi-hop redirect chains (`A -> B -> C -> D`) bleed crawl budget and latency.",
    },
    {
      q: "Why does **Core Web Vitals `INP` (Interaction to Next Paint)** replacing `FID` catch heavy React/analytics bundles?",
      a: "`FID` measured only the very *first* tap delay; `INP` measures the worst main-thread responsiveness delay across the **entire user visit** (`<= 200ms` goal)—exposing synchronous React re-renders, bloated chat widgets, or heavy JS blocking UI taps.",
    },
    {
      q: "What triggers a **Redirect Loop** or **Duplicate Trailing Slash / `www` Split** (`https://urbancode.in` vs `https://www.urbancode.in`)?",
      a: "Serving `200 OK` on both `www` and apex non-`www` (or `/seo` and `/seo/`) creates duplicate content across Google's index unless edge DNS/server enforces one strict canonical host and matching `<link rel='canonical'>`.",
    },
    {
      q: "How do **JSON-LD Schema (`Course`, `FAQPage`, `LocalBusiness`)** boost AI Search / Answer Engine Optimization (GEO/AEO) safely—and what triggers Google Manual Structured Data Penalties?",
      a: "Structured JSON-LD clarifies entities, branch addresses, fees/eligibility, and FAQs cleanly for search engines and LLMs. Putting fake 5-star review ratings, fabricated counts, or hidden schema text NOT visible to human readers violates Google Spam Policies and risks manual revocation!",
    },
    {
      q: "Why can an `'orphan page'` in `sitemap.xml` with zero internal `<a href>` links from the Homepage/Footer still struggle to rank?",
      a: "Sitemap inclusion prompts discovery, NOT authority! Without internal contextual links passing PageRank and anchor-text signals from strong pages (like the Homepage directory or relevant blogs), Google treats unlinked pages as low priority.",
    },
    {
      q: "How do **Log File Analysis / Search Console Crawl Stats** uncover wasted crawl budget on e-commerce or large sites?",
      a: "Inspection reveals bots spinning on endless `404` legacy links, infinite filter combinations, or bloated JS chunks—solved via proper `410/301` cleanup, clean internal architecture, and fast TTFB.",
    },
    {
      q: "When writing **Local SEO** pages for multi-branch institutes (Velachery vs Pallikaranai vs Tirunelveli), why does **Doorway Page** thin copy swapping ONLY city names fail Google's Helpful Content updates?",
      a: "Cloned templates swapping `'Chennai'` -> `'Tirunelveli'` fail quality signals. Each branch page needs unique local landmarks, distinct campus phone/address schema, authentic local FAQs, and branch-specific curriculum relevance.",
    },
  ],
  "social-media-management": [
    {
      q: "Why do Reels/Shorts with high 3-second Views still fail organic distribution if **Average Watch Percentage & Saves/Shares** stay low?",
      a: "Instagram/YouTube recommendation algorithms weigh **Shares (DM sends), Saves, and Completion Rate (>100% loop replays)** far more heavily than passive initial impressions or vanity likes. Design hook + tight pacing + saveable checklist value!",
    },
    {
      q: "Why can posting **external link-in-caption URLs** or watermarked TikTok videos crush organic reach on LinkedIn and Instagram?",
      a: "Platforms optimize session retention (`time spent inside app`): outbound link posts on Facebook/LinkedIn/X receive throttled feed distribution compared to native carousels/video, while third-party watermarks trigger explicit algorithmic demotion.",
    },
    {
      q: "How does optimizing **Social SEO (Alt Text, Spoken Keywords in Captions, On-Screen Text)** turn Instagram/YouTube into a search engine?",
      a: "Gen-Z and career learners increasingly search queries like `'Python course Velachery'` directly inside Instagram and YouTube search bars—keyword-rich spoken audio, OCR on-screen titles, and descriptive captions rank videos months after upload.",
    },
    {
      q: "What causes sudden **Audience Fatigue & Unfollows** when brands run purely promotional sales posters every day?",
      a: "Audiences follow for insight, relatability, or transformation. Following the **80/20 Value-to-Offer Mix** (educational breakdowns, behind-the-scenes student builds, myth-busting carousels -> 20% batch/demo offers) builds trust that actually converts DMs.",
    },
    {
      q: "How do **UTM Tracking Parameters** (`utm_source=instagram&utm_campaign=genai_reel`) prove real Social ROI when Google Analytics lumps untagged social app traffic under `Direct`?",
      a: "In-app browsers (Instagram/WhatsApp/LinkedIn mobile) often strip HTTP `Referrer` headers! Adding clean UTM tags onto Bio links and Story CTAs preserves exact reel-to-lead conversion attribution in GA4 and CRM.",
    },
    {
      q: "Why are **Carousel Documents (`PDF` on LinkedIn / `4:5` Multi-slide on IG)** driving higher Saves than single static posters?",
      a: "Swipe interactions boost dwell time per impression cleanly—and step-by-step 'cheat sheet' frameworks encourage users to hit **Save** for interview revision later.",
    },
    {
      q: "How do you handle negative or troll comments on a brand post without escalating PR damage?",
      a: "Distinguish genuine student complaints (respond fast publicly with empathy + take offline via DM to resolve) from obvious spam bots (hide/delete quietly). Never delete valid constructive criticism awkwardly, which triggers Streisand backlash.",
    },
    {
      q: "Why does buying fake followers or joining Engagement Pods permanently destroy an Instagram/LinkedIn account's future organic reach?",
      a: "When the algorithm tests a new post on your first 5% sample audience and fake/bot followers scroll past with zero real watch time, it flags the content low-quality and halts wider Explore/For-You distribution!",
    },
    {
      q: "How do **Content Pillars** prevent blank-calendar burnout across monthly brand management?",
      a: "Splitting posts into 4 recurring buckets (Educational Tips, Student Outcomes/Projects, Industry/Interview Myths, Campus Culture & Offers) guarantees variety and rapid batch production.",
    },
    {
      q: "What metric separates true Brand Affinity from one-off viral fluke Reels?",
      a: "**Profile Visits -> Follows per Reach Ratio** and **Non-Follower Reach vs Existing Follower Retention**: a viral meme gets views with 0.01% follows, while sharp niche content converts 1%+ viewers into loyal target followers.",
    },
  ],
  "linkedin-marketing-and-personal-branding": [
    {
      q: "Why does LinkedIn's feed algorithm heavily penalize adding outbound links inside the main post body (`urbancode.in/...`)—and what works better now?",
      a: "LinkedIn suppresses posts designed to pull users off LinkedIn immediately. While 'link in comments' hacks have softened too, native **Document PDF Carousels**, **Zero-click storytelling**, and driving profile/Featured section clicks perform far better.",
    },
    {
      q: "What happens during the crucial **First 60 Minutes ('Golden Hour' / Dwell Time)** after publishing a LinkedIn post?",
      a: "LinkedIn pushes posts first to a small test slice of 1st-degree connections and checks **Dwell Time** (did readers stop scrolling, click `...see more`, and read?) plus meaningful multi-word comments (`> 5–10 words`) before expanding into 2nd/3rd-degree feeds.",
    },
    {
      q: "How do you optimize a LinkedIn **Headline & About Section** for LinkedIn Recruiter Boolean Search instead of vague buzzwords like `'Passionate Learner'`?",
      a: "Recruiters search exact role/skill Booleans (`\"MERN Stack\" AND \"TypeScript\" AND \"Next.js\" AND \"Chennai\"`). Put exact target job titles + core technical keywords inside the Headline (top weighted field!), Skills (`50` max, endorsed top 3), and Experience bullets.",
    },
    {
      q: "Why do **Company Pages** average 3–5x lower organic reach than **Founder / Employee Personal Profiles**—and how does Employee Advocacy bridge that?",
      a: "People connect with faces and authentic lessons over corporate logos. Sharing raw project teardowns on Personal Profiles while tagging or cross-amplifying the Company Page generates warm inbound DMs and B2B trust.",
    },
    {
      q: "In **LinkedIn Ads (Campaign Manager)**, why can turning on **Audience Expansion** and **LinkedIn Audience Network** quietly burn B2B budget on low-intent mobile clicks?",
      a: "Audience Expansion widens targeting past your strict Job Title/Seniority filters, while Audience Network serves ads on third-party mobile apps prone to accidental clicks! Disable both on tight B2B budgets and review **Demographics breakdown** weekly.",
    },
    {
      q: "How does **LinkedIn Conversation Ads / Lead Gen Forms** beat driving cold mobile traffic to slow external landing pages?",
      a: "Native Lead Gen Forms auto-fill verified name, email, phone, and company from the user's LinkedIn profile in 2 taps—doubling conversion rates on mobile compared to typing forms from scratch.",
    },
    {
      q: "Why do generic automated cold connection pitches (`'Hi, I noticed your profile, buy my service'`) destroy acceptance rates and trigger account restrictions?",
      a: "High `I don't know this person` flags from rejected invites throttle LinkedIn weekly invite caps! Personalized zero-pitch connection notes referencing a genuine shared post/project convert cleanly and open natural conversations.",
    },
    {
      q: "How does **LinkedIn's Featured Section** turn profile visitors into booked demo calls or recruiter interviews?",
      a: "Pinning top case studies, live deployed GitHub demos, video walkthroughs, or a direct booking link right under the Profile Intro gives high-intent visitors immediate social proof without scrolling down.",
    },
    {
      q: "What is **SSI (Social Selling Index)** on LinkedIn—and which of its 4 pillars actually impacts inbound pipeline?",
      a: "SSI tracks Brand Completeness, Finding Right People, Engaging with Insights, and Building Relationships. Focusing practically on niche relevance and consistent helpful commenting on target buyers'/recruiters' posts drives real replies.",
    },
    {
      q: "Why should a technical candidate or B2B brand write **'How I Fixed X Bug'** posts instead of generic motivational quotes?",
      a: "Specific problem-diagnosis-solution breakdowns attract niche peers, hiring managers, and qualified buyers actively filtering for real domain competence.",
    },
  ],
  "meta-campaigns": [
    {
      q: "Since Apple's **iOS 14.5+ ATT** privacy update stripped client browser Pixel cookies, why must modern Meta campaigns pair Browser Pixel with **Conversions API (CAPI) + `event_id` Deduplication**?",
      a: "Safari ITP and ad blockers drop ~20–35% of client Pixel fires, starving Meta's algorithm of conversion data. Server-side **CAPI** sends hashed conversion events directly from backend CRM/server, while matching `event_id` ensures Meta never double-counts Pixel + CAPI fires!",
    },
    {
      q: "Why do constantly editing campaign budgets (`+50%` overnight) or pausing ads reset Meta's **Learning Phase ('Learning Limited')**—and how does the `20%` scaling rule prevent CPA spikes?",
      a: "Every ad set needs ~`50 optimization events per 7 days` to stabilize delivery. Big edits (`>20%` budget jumps or changing creatives/audiences) throw ad sets back into unstable exploration. Scale winning budgets smoothly (`15–20%` every 48–72 hours) or duplicate into higher-budget tests.",
    },
    {
      q: "When running **Meta Instant Lead Forms**, why do marketers often see 200 cheap ₹30 leads where 80% don't remember filling the form—and how do **Higher Intent + Custom Qualifying Questions** fix lead quality?",
      a: "Auto-filled default forms let sleepy scrollers submit in 2 accidental taps! Switching form type to **Higher Intent (slide-to-submit)**, adding 1–2 non-autofill custom qualifying questions (`'Preferred branch / budget?'`), and optimizing downstream CRM **Conversion Leads (offline CAPI)** trades cheap junk leads for real sales-qualified buyers.",
    },
    {
      q: "In **Meta Ads Auction (`Total Value = Bid x Estimated Action Rate + Ad Quality`)**, why can an engaging high-CTR video beat a competitor bidding 2x higher CPM?",
      a: "Meta's auction rewards Estimated Action Rate and positive user feedback (`Ad Relevance Diagnostics`), giving engaging native creatives lower CPMs and cheaper Cost-Per-Lead even against bigger spenders.",
    },
    {
      q: "What is **Audience Overlap & Auction Self-Competition** when running 4 separate ad sets targeting Chennai IT students simultaneously?",
      a: "Running multiple small ad sets targeting overlapping `Chennai 18–26` pools wastes budget competing against yourself and splits conversion signals! Consolidate cleanly into fewer broader **Advantage+ / ABO/CBO** ad sets so Meta optimizes liquidity faster.",
    },
    {
      q: "How do you distinguish **Creative Fatigue** from **Landing Page Friction** using Meta Funnel Metrics (`Thumbstop Rate`, `Outbound CTR`, `Connect Rate`, `LP CVR`)?",
      a: "Falling `Outbound CTR (< 1%)` and rising `Frequency (> 3.5)` indicate **Creative Fatigue** (refresh hooks/videos); strong CTR yet weak `Landing Page Views / Link Clicks (< 70%)` means **slow page load**; strong LP views with zero form submits points to **weak offer / form friction**.",
    },
    {
      q: "Why is optimizing a Lead Campaign for **Link Clicks (`Traffic`)** instead of **Leads (`Conversions`)** a classic expensive mistake?",
      a: "Meta's AI delivers literally what you optimize for: `Traffic` finds serial accidental clickers who bounce instantly and never fill forms! Always optimize for the **deepest measurable conversion event** (`Lead`, `Schedule`, `Purchase`).",
    },
    {
      q: "How do **Dynamic Creative / Advantage+ Placements** prevent wasting Reels impressions on static `1:1` graphics?",
      a: "Supplying tailored `9:16` vertical videos for Reels/Stories alongside `4:5` / `1:1` Feed creatives lets Meta match native aspect ratios across placements without awkward auto-cropping.",
    },
    {
      q: "Why must **Special Ad Categories (`Employment`, `Housing`, `Credit`)** be declared accurately when running job-training or hiring ads?",
      a: "Omitting Special Ad Category flags on job-related or housing ads triggers immediate Meta policy rejections or disabled Ad Accounts; enabling it restricts narrow age/gender/ZIP targeting intentionally for anti-discrimination compliance.",
    },
    {
      q: "How do **180-Day Engaged / Video-View Custom Audiences** + **Exclusion Lists** lower Retargeting CPAs without annoying converted leads?",
      a: "Always **Exclude existing Converters (`30–90 days Leads`)** from Top-of-Funnel acquisition and Retargeting ad sets so paid impressions stop chasing people who already enrolled!",
    },
  ],
  "medical-coding": [
    {
      q: "In ICD-10-CM, what is the critical guideline difference between **`Excludes1`** and **`Excludes2`** notes—and why does ignoring `Excludes1` trigger instant claim denials?",
      a: "**`Excludes1`** means **'NOT CODED HERE'** (two mutually exclusive conditions like congenital vs acquired cannot coexist on the same patient—report ONLY one unless documented as truly unrelated!). **`Excludes2`** means **'Not included here'**, meaning the patient *can* have both conditions simultaneously, so code BOTH when documented.",
    },
    {
      q: "How does coding **Sepsis vs Severe Sepsis (`R65.2-`) vs Septic Shock** require strict sequencing under ICD-10-CM Official Guidelines?",
      a: "For Sepsis due to an underlying infection, code the systemic infection first (`A41.9` etc.) followed by localized infection; if **Severe Sepsis** (acute organ dysfunction present) applies, add **`R65.20`** (without shock) or **`R65.21`** (with septic shock) *secondary*—and NEVER assign `R65.2-` unless physician documentation links organ dysfunction specifically to sepsis!",
    },
    {
      q: "Why does choosing **7th Character Extension (`A`, `D`, `S`)** on Injury/Fracture codes depend on *active treatment vs healing recovery*, NOT simply whether it's the patient's 1st or 2nd visit?",
      a: "`A` (Initial Encounter) covers active treatment—even across multiple visits/ER transfers until definitive surgical/active care finishes! `D` (Subsequent Encounter) applies strictly during routine healing/cast checks/PT, while `S` (Sequela) covers late residual complications after acute healing ends.",
    },
    {
      q: "In CPT Evaluation & Management (E/M 2021/2023+ Guidelines), why did **History & Physical Exam length** stop determining Office/Outpatient E/M levels (`99202–99215`)?",
      a: "Updated CPT E/M guidelines select outpatient levels purely by **Medical Decision Making (MDM)** complexity OR **Total Time** spent on the encounter date—eliminating bloated copy-paste ROS/exam template padding.",
    },
    {
      q: "How do **Modifier `-25`** vs **Modifier `-59`** (and `X{EPSU}` modifiers) bypass NCCI Bundling Edits legally without upcoding abuse?",
      a: "**Modifier `-25`** attaches strictly to a **Significant, Separately Identifiable E/M service** by the same physician on the same day as a minor procedure; **Modifier `-59`** (prefer specific `XE, XS, XP, XU`) unbundles two distinct procedures performed at separate anatomical sites/sessions—never apply `-59` purely to bypass edits without distinct chart proof!",
    },
    {
      q: "In **Neoplasm Coding**, when do you code **Secondary Metastatic site (`C77–C79`)** BEFORE Primary Malignancy—and when is **`Z85.-` Personal History** mandatory instead of active `C-code`?",
      a: "When admission/treatment targets solely the metastatic site (e.g. brain metastasis), sequence **Secondary (`C79.-`) FIRST**, followed by Primary! Once the primary tumor is completely excised with NO ongoing adjuvant treatment (`chemo/radiation`), assign **`Z85.-`** rather than an active malignancy code.",
    },
    {
      q: "Why does ICD-10-CM rule **`Uncertain / Probable / Rule Out`** differently in **Outpatient vs Inpatient** settings?",
      a: "In **Outpatient/Clinic** coding, NEVER code `'rule out'` or `'suspected'` conditions as confirmed—code only confirmed signs/symptoms (`R-codes`)! In **Inpatient Hospital** coding (at discharge), code documented `'probable/suspected'` diagnoses as if established.",
    },
    {
      q: "When coding **Diabetes Mellitus (`E08–E13`)**, why must coders check Combination Codes (`E11.65`, `E11.21`, `E11.42`) + `Z79.4` Long-Term Insulin vs `Z79.84` Oral Hypoglycemics?",
      a: "ICD-10 assumes `'with'` causal linkage automatically for specific complications listed under the diabetic `with` subterm unless the physician explicitly states unrelated! Always pair long-term insulin (`Z79.4`) or oral meds (`Z79.84`) on Type 2 patients unless insulin is only temporary inpatient control.",
    },
    {
      q: "What happens if an outpatient coder assigns **`Modifier -50` (Bilateral)** to a CPT code whose description ALREADY states `(unilateral or bilateral)`?",
      a: "Adding `-50` onto an inherently bilateral CPT code triggers automatic NCCI/MUE rejection or improper double payment flags—always inspect CPT parentheticals and CMS MUE limits first.",
    },
    {
      q: "Why is **`code-first` / `use additional code`** directional instruction inside the Tabular List tested heavily in CPC interviews?",
      a: "`Code first` mandates sequencing the underlying etiology before the manifestation (`E11.319` before `H36` etc. per pairing), while `Use additional code` requires appending secondary organism (`B95–B97`) or external cause details for complete claim specificity.",
    },
  ],
  "medical-billing": [
    {
      q: "In US Healthcare Revenue Cycle Management (RCM), what is the critical difference between a **Claim Rejection** vs a **Claim Denial**?",
      a: "A **Rejection** happens *upstream* at the Clearinghouse or payer front-end gateway due to syntax/missing demographic/NPI errors (`never entered payer adjudication`—fix and resubmit fast!). A **Denial** happens *after* adjudication inside the payer system (`CO-16`, `CO-97`, `PR-1`) and requires formal appeal, corrected claim (`Frequency Code 7`), or patient responsibility transfer.",
    },
    {
      q: "How do **CARC & RARC Codes** (`CO-45`, `CO-97`, `PR-1`, `PR-2`, `OA-23`) govern whether AR reps write off balances, bill the patient, or appeal?",
      a: "`CO-45` (Contractual Exceeds Fee Schedule) = mandatory **contractual write-off** (never bill patient!); `PR-1/2/3` (Deductible/Coinsurance/Copay) = **patient balance**; `CO-97` (Payment Included in Primary Procedure) or `CO-50` (Medical Necessity) = inspect coding/notes for appeal or corrected claim!",
    },
    {
      q: "Why does submitting a Corrected Claim with `Frequency Code 1` instead of **`Frequency Code 7`** (CMS-1500 Box 22 / CLM05-3) trigger instant **`CO-18 Duplicate Claim`** denials?",
      a: "Sending a fixed claim with original Frequency `1` looks identical to the already-adjudicated claim on file! Corrected electronic `837P` claims must submit `Frequency 7 (Replacement)` referencing the payer's original ICN/DCN Control Number.",
    },
    {
      q: "What is **Coordination of Benefits (COB)** + **Birthday Rule** when a dependent child has active medical insurance through BOTH parents?",
      a: "Under NAIC's **Birthday Rule**, the parent whose birthday month & day falls *earlier in the calendar year* holds **Primary** coverage (year of birth doesn't matter!); Secondary insurance only adjudicates *after* receiving the Primary EOB/ERA.",
    },
    {
      q: "Why must AR callers track **Timely Filing Limits (`90 days` vs `180 days` vs `365 days` Medicare)** separately from Appeal Windows?",
      a: "Missing a commercial payer's strict `90-day` initial filing deadline (`CO-29`) forces an unrecoverable provider write-off unless you prove prior electronic clearinghouse acceptance (`999`/`277CA` receipt) within deadline!",
    },
    {
      q: "How do **EDI `837`, `835`, `270/271`, and `276/277`** X12 transactions map across the end-to-end RCM lifecycle?",
      a: "`270/271` verifies real-time Patient Eligibility & Benefits; `837P/I` submits electronic Professional/Institutional Claims; `277CA` confirms Clearinghouse/Payer Claim Acceptance; `835` delivers Electronic Remittance Advice (ERA) payment & adjustment breakdown for auto-posting.",
    },
    {
      q: "Why does **`Medicare Global Surgical Period` (`0`, `10`, or `90` days)** deny routine post-op E/M visits billed by the operating surgeon?",
      a: "CMS bundles routine follow-up visits and minor complication management into the single global surgical fee (`90` days major / `10` days minor). Unrelated E/M visits require Modifier `-24`, while staged/return-to-OR procedures require `-58` or `-78`.",
    },
    {
      q: "What causes **`CO-197 Precertification / Prior Authorization Absent`** denials—and why can Retro-Authorization fail with commercial HMOs?",
      a: "High-cost MRI/CT imaging, inpatient stays, and specialty infusions require documented Prior Auth BEFORE service delivery. While rare urgent ER exceptions permit retro-auth within `48–72` hours, elective HMO visits without prior auth typically trigger automatic unrecoverable write-offs.",
    },
    {
      q: "What is the role of **Box 24J (Rendering NPI) vs Box 32 (Service Facility) vs Box 33 (Billing Provider)** on a CMS-1500 claim?",
      a: "Confusing Individual Type-1 NPI (`Rendering Physician`) with Group Type-2 NPI (`Billing Organization`) or missing Physical Location (`Box 32`) triggers credentialing mismatches (`CO-16 / CO-185`) halting payment.",
    },
    {
      q: "How do **Clean Claim Rate (CCR > 95%)** and **Days in AR (< 35–40 days)** measure RCM billing health better than raw Collections alone?",
      a: "High gross collections can mask sloppy front-end scrubbing that wastes 3x AR rework touches. Clean Claim Rate measures first-pass acceptance without rejections/denials, keeping Days in AR tight and predictable.",
    },
  ],
  "salesforce-administrator": [
    {
      q: "In Salesforce Security Model, if **OWD (Organization-Wide Defaults)** is `Public Read Only`, can a **Permission Set** or **Sharing Rule** restrict a user from seeing records?",
      a: "NEVER! Salesforce sharing is strictly **additive** (starts locked-down at OWD and opens upward via Role Hierarchy, Sharing Rules, Manual Sharing, Teams). You can NEVER restrict access below OWD—always set OWD as restrictive as your tightest user requires (`Private`), then open upward.",
    },
    {
      q: "What is the critical difference between **Profiles** vs **Permission Sets / Permission Set Groups**—and why is Salesforce retiring broad Profile permissions?",
      a: "Every user gets exactly ONE Profile (best kept minimal for login hours, IP ranges, app defaults), while modular **Permission Sets** and **Permission Set Groups** (with Muting Permission Sets!) grant additive object/field access cleanly across personas without cloning 40 bloated Profiles.",
    },
    {
      q: "When building relationships between Objects, why can picking **Master-Detail** instead of **Lookup** break flexibility—yet unlock **Roll-Up Summary Fields**?",
      a: "Master-Detail enforces cascading delete, inherits parent sharing security automatically, makes child Owner disappear, and unlocks native **Roll-Up Summary** fields (`SUM/COUNT/MAX`). You cannot convert Lookup -> Master-Detail directly if ANY existing child rows lack a populated parent value!",
    },
    {
      q: "In **Salesforce Flow**, when should you build a **Before-Save (`Fast Field Updates`) Record-Triggered Flow** vs **After-Save (`Actions & Related Records`)**?",
      a: "When updating fields on the *triggering record itself*, ALWAYS choose **Before-Save**—it runs ~10x faster inside the database pre-commit phase without firing extra recursive DML saves! Reserve **After-Save** strictly for updating related child/parent records, creating tasks, or sending emails/callouts.",
    },
    {
      q: "Why does placing `Get Records` or `Update Records` elements **INSIDE a Flow `Loop`** risk hitting Salesforce **Governor Limits (`Too many SOQL queries: 101` / `151 DML`)**?",
      a: "Processing 150 records one-by-one inside a Loop executes 150 separate SOQL/DML calls, instantly crashing the transaction! Collect updated record variables inside an **Assignment** collection inside the loop, then execute ONE single bulk `Update Records` *outside after the loop*.",
    },
    {
      q: "What happens in Salesforce **Order of Execution** if a **Validation Rule** runs relative to Before-Save Flows vs Roll-Up Summaries?",
      a: "System validation (required fields/formats) -> **Before-Save Flows** -> Before Apex Triggers -> **Custom Validation Rules** -> Save to DB (no commit) -> After Triggers -> Assignment/Auto-Response/Workflow -> **After-Save Flows** -> Roll-Up Summaries -> Final DB Commit. Thus Before-Save Flows can sanitize a field right BEFORE Validation Rules reject it!",
    },
    {
      q: "Why does **Dynamic Forms** on Lightning Record Pages eliminate maintaining 6 separate Page Layouts per Record Type?",
      a: "Dynamic Forms lets admins set per-field visibility filters directly inside Lightning App Builder (`Show Discount % ONLY if Profile = Sales Manager AND Amount > 50,000`), replacing cluttered cloned Page Layouts.",
    },
    {
      q: "How do **Cross-Object Formula Fields** vs **Validation Rules** behave regarding `$RecordType` or deleted parent lookups?",
      a: "Formulas evaluate dynamically on read without firing database triggers or modifying `LastModifiedDate`, whereas Roll-Up summaries or automation update stored fields on write.",
    },
    {
      q: "In Salesforce Reports, why does a **Joined Report** vs **Custom Report Type (`with or without` / Left Outer Join)** solve missing parent records?",
      a: "Standard `'Accounts with Opportunities'` hides Accounts that have ZERO deals! Building a Custom Report Type (`Accounts with or without Opportunities`) surfaces untouched Accounts alongside pipeline metrics cleanly.",
    },
    {
      q: "What breaks when deploying Change Sets containing a Flow without including newly referenced Custom Fields or Email Templates?",
      a: "Change Sets validate dependencies strictly on upload/deploy; omitting referenced fields/permission sets fails validation, and deployed Flows land **Inactive** in Production unless activated manually (or deployed active via DevOps Center/CLI settings).",
    },
  ],
  "salesforce-developer": [
    {
      q: "In Apex Triggers, why is putting `SOQL` or `DML` directly inside a `for (Account acc : Trigger.new)` loop a guaranteed production outage—and how does **Bulkification (`Map<Id, SObject>`)** prevent `101 SOQL` crashes?",
      a: "Data Loader uploads or Flow bulk batches pass up to `200` records per trigger chunk; just 1 query inside a `for` loop immediately hits the **100 SOQL / 150 DML** governor limit! Collect parent IDs into a `Set<Id>`, execute ONE query into a `Map<Id, Account>`, and run ONE final `update list;` outside.",
    },
    {
      q: "Why can an `after update` Apex Trigger updating `Trigger.new` throw **`System.FinalException: Record is read-only`**, OR trigger infinite recursion when calling `update clone`?",
      a: "`Trigger.new` records are locked read-only during `after` triggers (mutate own-record fields strictly inside **`before`** triggers without extra DML!). When updating related/same records in `after`, guard against infinite trigger loops via a `Set<Id> processedIds` recursion helper (NOT a plain `static Boolean`, which silently skips batches 201–400 in Data Loader uploads!).",
    },
    {
      q: "Why is **`with sharing`** NOT enabled by default on Apex Classes—and what catastrophic leak occurs if an LWC `@AuraEnabled` controller omits `with sharing` + `WITH USER_MODE`?",
      a: "Apex classes default to **System Context** (ignoring OWD & Sharing Rules AND Field-Level Security unless `with sharing` + `WITH USER_MODE` / `Security.stripInaccessible()` are enforced!). Omitting sharing lets junior users view confidential CEO/HR records via custom LWCs.",
    },
    {
      q: "How do **Asynchronous Apex** choices (**`@future` vs `Queueable` vs `Batchable` vs `Scheduled`**) differ when making HTTP Callouts or processing 2 million records?",
      a: "`@future` cannot accept non-primitive SObjects or chain jobs; **`Queueable`** accepts complex objects, yields an `AsyncApexJob` ID, and allows chaining; **`Batch Apex`** chunks up to `50 million` records in `200`-row transactions (with `Database.Stateful` if needed) and avoids mixed-DML limits.",
    },
    {
      q: "In **Lightning Web Components (LWC)**, why does mutating an array item `this.items.push(row)` NOT re-render the template—and when does **`@track`** still matter?",
      a: "LWC tracks top-level property *reassignment* (`this.items = [...this.items, row]`). Deep nested object/array internal mutations (`this.obj.nested.count++`) aren't observed unless decorated with `@track` or replaced immutably.",
    },
    {
      q: "Why does calling an Apex method imperatively (`await saveRecord(...)`) vs **`@wire(getAccounts, { search: '$term' })`** differ for caching and DML writes?",
      a: "Wire methods MUST be `@AuraEnabled(cacheable=true)` (using Lightning Data Service cache automatically—forbidding DML writes!) and re-fire reactively when `$term` changes. Any Apex method performing DML (`insert/update`) MUST be called **imperatively** and call `refreshApex()` afterwards if updating wired views.",
    },
    {
      q: "How do **`Database.insert(list, false)`** handle partial batch failures cleanly compared to plain `insert list;`?",
      a: "Plain `insert list;` rolls back ALL 200 rows if even 1 fails validation. `Database.insert(list, false)` returns `Database.SaveResult[]` so valid rows succeed while failed rows log exact per-record errors.",
    },
    {
      q: "What causes Salesforce's **`System.CalloutException: You have uncommitted work pending`** inside Apex Integration tests or triggers?",
      a: "Salesforce forbids making an external HTTP Callout *after* uncommitted DML (`insert/update`) inside the same transaction so DB locks don't stall waiting on slow external APIs! Execute callouts *before* DML, or move them into async Queueable jobs (`AllowsCallouts`).",
    },
    {
      q: "Why must Apex Unit Tests ALWAYS use **`Test.startTest()` / `Test.stopTest()`** AND avoid **`SeeAllData=true`**?",
      a: "`Test.startTest()` resets a fresh set of Governor Limits for the tested unit and `Test.stopTest()` forces all async `@future`/`Queueable`/`Batch` jobs to complete synchronously before assertions! `SeeAllData=true` makes tests fragile and environment-dependent.",
    },
    {
      q: "In LWC parent-child communication, why must child components NEVER mutate `@api` props directly and instead dispatch `CustomEvent`?",
      a: "`@api` properties received from parents are strictly read-only in LWC—mutating them throws runtime errors. Emit `this.dispatchEvent(new CustomEvent('selected', { detail: id }))` upward cleanly (using Lightning Message Service across unrelated sibling trees).",
    },
  ],
  "microsoft-power-automate": [
    {
      q: "Why does Power Automate's **`Apply to each`** loop on 2,000 SharePoint items run painfully slowly (or burn daily API limits)—and how do **Filter Array / Select / OData Filter Query** fix it?",
      a: "Default sequential loops + `Get items` without OData filtering (`Status eq 'Pending'`) drag 2,000 rows over HTTP then evaluate Conditions one-by-one! Push filters straight into `Get items` **Filter Query**, turn on **Concurrency Control (`20–50`)** on independent loops, and use `Select` / `Filter Array` for instant in-memory transforms.",
    },
    {
      q: "Why does SharePoint `Get items` silently return ONLY **100 rows** out of 1,500 unless you configure Pagination?",
      a: "By default, SharePoint `Get items` caps response page size at `100` (`Top Count`)! Turn on **Settings -> Pagination -> Threshold (`e.g. 5000`)** so Power Automate retrieves all matching records.",
    },
    {
      q: "How do **`Trigger Conditions`** prevent infinite SharePoint/Dataverse update loops while cutting unnecessary Flow Run billing?",
      a: "Putting `@equals(triggerOutputs()?['body/ApprovalStatus/Value'], 'Submitted')` inside the Trigger's **Settings -> Trigger Conditions** prevents the Flow from even *starting* on unrelated item edits—saving API calls and killing self-update loops cleanly.",
    },
    {
      q: "What happens to a **30-day Approval Flow (`Start and wait for an approval`)** on Day 29—and why does Power Automate time out silently?",
      a: "Every running Power Automate Cloud Flow has a hard **30-day maximum run lifetime**! Long multi-stage approvals must split stages into separate stateless flows triggered by Dataverse/SharePoint status columns rather than leaving one flow paused 29+ days.",
    },
    {
      q: "How do **Scope blocks + `Configure run after` (`has failed`, `has timed out`)** implement reliable `Try-Catch-Finally` error handling in Power Automate?",
      a: "Group business steps inside a **`Try` Scope**, attach a sibling **`Catch` Scope** configured via `Configure run after -> has failed / has timed out`, extract error details using `result('Try_Scope')`, notify IT/Teams, and mark `Terminate -> Failed` cleanly!",
    },
    {
      q: "Why do `Null` values inside Dynamic Content (`outputs('Get_item')?['body/Manager/Email']`) crash Power Automate expressions—and how does safe navigation **`coalesce()` / `?`** stop crashes?",
      a: "Accessing nested properties directly without `?` throws invalid-template errors when a field is empty. Using optional chaining `?['Manager']?['Email']` combined with `coalesce(..., 'fallback@...')` keeps flows resilient.",
    },
    {
      q: "What breaks when an automated Power Automate flow is built under a single employee's **personal Connection** and that employee leaves the company?",
      a: "When the creator's Microsoft 365 license/account is disabled, every Outlook/SharePoint/SQL connector tied to their personal token fails immediately! Build production flows inside **Solutions** using **Service Accounts / Service Principals** and **Connection References**.",
    },
    {
      q: "Why does formatting dates inside Power Automate fail unless you account for UTC (`utcNow()`) vs **`convertTimeZone(..., 'UTC', 'India Standard Time')`**?",
      a: "All cloud triggers, SharePoint timestamps, and `utcNow()` execute strictly in UTC! Sending raw timestamps in Indian IST emails shifts dates/times backward by `5:30` hours unless converted explicitly via `convertTimeZone`.",
    },
    {
      q: "When building JSON payloads in `HTTP` or `Send an HTTP request to SharePoint`, why is **`Parse JSON` Schema failing on `null` fields**?",
      a: "Auto-generated schemas from a single sample payload mark fields strictly as `\"type\": \"string\"`—crashing the moment a future item sends `null`! Edit schemas cleanly to `\"type\": [\"string\", \"null\"]` or read fields directly via safe expressions.",
    },
    {
      q: "What is the licensing difference between **Standard Connectors** (SharePoint, Teams, Outlook) vs **Premium Connectors** (HTTP, SQL Server, Dataverse, Custom Connectors)?",
      a: "Standard Microsoft 365 connectors come included in standard M365 user licenses, whereas Premium connectors require dedicated Power Automate Premium (Per User / Per Process) licensing.",
    },
  ],
};
