# The Rumble — Website

Rebuild of **therumbleband.com** for **The Rumble Ft. Big Chief Joseph Boudreaux Jr.**,
the Grammy-nominated New Orleans Mardi Gras Indian funk band.
Live preview: **the-rumble.vercel.app**.

Stack: **Next.js 15 (App Router) + React 19**, plain-CSS design system, `next/font`.
Content lives in **Sanity**; `content/site.js` is the fallback + seed source (see CMS below).

## Creative direction

- **Feature the new album heavily.** Cover art reads **"Ain't No Dying"**; a press listing
  shows **"Ain't No Dyin'"** with a single **"Burn It Down"** — **spelling still to be
  confirmed with the band.** The album cover (dark cemetery scene, blood-red Blackletter
  title) is the aesthetic anchor.
- **Aesthetic:** dark + blood red, cinematic, Blackletter display type.
- **Typography (decided):**
  - `Manufacturing Consent` → all display headings sitewide (Dec 2026), via the
    `--font-gothic` var. One weight only, so headings are 400 (no faux bold). Replaced
    `Grenze Gotisch`, which had replaced `UnifrakturMaguntia` (Sept 2026). Lancelot and
    Quattrocento were tried and passed over.
  - `UnifrakturMaguntia` → kept for the two lockup-like spots only: the navbar
    wordmark (`.brand`) and the homepage hero title (`.hero h1.display`).
  - `Anton` → still the `--font-display` fallback; used by the mobile menu links
  - `Inter` → body and most of the site (stays sans-serif)

## Where things live

- **Typography:** `app/layout.js` (next/font imports) + display-type block at the bottom of
  `app/globals.css`. CSS vars `--font-gothic`, `--font-blackletter`.
- **Audio player:** `app/_components/AudioPlayer.js` — exports `AudioProvider`, `useAudio()`,
  `HeaderPlayer`, `ListenButton`. Single `<audio>` instance in the root layout (persists
  across routes), no autoplay. Track list is `tracks` + `featuredTrackId` in
  `content/site.js`. **`src` fields are empty — needs real hosted audio.** Any element can
  start playback via `useAudio().play(track)`.
- **Video page:** `app/(site)/media/page.js` renders `videos` from `content/site.js` (fields:
  `id`, `title`, `context`, `category` = `performance` | `feature`). `VideoCard` is
  click-to-play YouTube embed.
- **Releases:** `app/_components/ReleaseGrid.js` renders the discography as square
  album-cover tiles (homepage "Latest Releases" + `/music`, which passes `showTags`).
  A release without a `cover` falls back to a typographic sleeve.
- **Tour dates:** `/shows` uses the official Bandsintown embed
  (`app/_components/BandsintownWidget.js`). The homepage tour blade instead fetches the
  next few dates server-side via `lib/bandsintown.js` (public REST API v3.1, `app_id` must
  carry the `js_` prefix) and falls back to a plain "View Tour Dates" band on any error.
- **GRAMMY page:** `/grammy` (`app/(site)/grammy/page.js`, `/grammys` redirects there), content in
  the code-only `grammy` export in `content/site.js`, styles in the `gr-` block at the end of
  `globals.css`. The sitewide OG image in `app/layout.js` is temporarily the nomination graphic
  (`public/images/grammy/og-grammy-nominee.jpg`, rendered from `nom-og.html` in the GroundUP
  Dropbox "2026 Grammy/nominations/src"). After the 69th GRAMMYs: restore the band-photo OG
  image and drop the "GRAMMYs" nav item.
- **Mailing list:** `app/_components/NewsletterForm.js` (on `/contact`) posts to
  `app/api/subscribe/route.js`, which saves each signup to Sanity as a `subscriber` doc via
  `sanity/lib/writeClient.js` (needs `SANITY_API_WRITE_TOKEN`), and also forwards to
  Buttondown if `BUTTONDOWN_API_KEY` is set. Subscriber `_id`s are `subscriber.<sha256(email)>`
  — the dot keeps them out of public dataset queries; **don't change that ID shape.**
  Form has a `company` honeypot field.
- **CMS (Sanity):** embedded Studio at `/studio` (`app/studio/[[...tool]]/page.jsx`),
  `sanity.config.js`, and `sanity/` (`env.js`, `lib/client.js`, `lib/image.js`,
  `schemaTypes/*`). Singletons (fixed `_id` = type name): siteSettings, homePage,
  aboutPage, suitPage. Collections: album (featured one = homepage blade + header
  Listen track), release, video, member, merchItem.
  **All pages + the footer read via getters in `sanity/lib/data.js`** (60s ISR). Each
  GROQ projection returns the same shape as its `content/site.js` fallback, used when
  Sanity is unreachable, empty, or a singleton field is blank. Only `nav` and the
  Bandsintown ids are code-only.
  **Seed/reset:** `node --env-file=.env.local scripts/seed-sanity.mjs` pushes
  `content/site.js` + `public/` images into Sanity (idempotent, but overwrites Studio
  edits to those docs).

## Setup required to run everything

```bash
# Sanity/Studio won't build until these are installed (commit package.json after):
npm install sanity next-sanity @sanity/vision @sanity/image-url @portabletext/react styled-components
```

`.env.local` (copy from `.env.local.example`):

```
NEXT_PUBLIC_SANITY_PROJECT_ID=...      # create a free project at sanity.io/manage
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
SANITY_API_WRITE_TOKEN=...              # Editor token, server-only — mailing-list signups
BUTTONDOWN_API_KEY=...                  # optional; buttondown.email/settings/api (server-only)
```

Also add `localhost:3000` + the production domain to Sanity project **CORS origins**.
Full notes in `SANITY_SETUP.md`.

## Pending work (roughly prioritized)

1. **Images** — pull from the shared Google Drive "Photos" folder once available;
   resize/optimize into `public/images/`; wire the album cover as hero + refresh the
   gallery. Grab the hi-res "Ain't No Dying" cover. (All four release sleeves are now
   in `public/images/album/`, so no release uses the `ReleaseGrid` fallback tile.)
2. **Sanity** — content is migrated and seeded (Sept 2026). Remaining: add
   `localhost:3000` + production domain as Studio hosts/CORS origins; set up a
   revalidation webhook if 60s ISR is too slow for editors.
3. **Shopify store** — need the store domain + a **Storefront API token**; build the
   storefront + product components into the site.
4. **Audio** — get hosted MP3s (previews or full tracks) from the band; fill
   the featured album's tracks in Sanity (audio file or URL); add play triggers on the
   Music page.
5. **Merch prices** — confirmed: `$35` tanks, `$9` sticker set. Tee prices unknown
   ("View in shop" placeholders). Repoint merch links when the store moves off the
   GoDaddy shop.
6. **Confirm album title spelling.**

## Notes

- `next/font` downloads fonts at build time → the build needs network access.

## Key references

- Deploy: the-rumble.vercel.app · Old site: therumbleband.com
- YouTube channel: `UCusEt8ovDC2KdHb1Hp7qC3g` · Bandsintown artist id: `id_15516447`
