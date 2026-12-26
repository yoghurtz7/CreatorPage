# CreatorPage

A free, open-source website template for YouTubers, TikTok creators and
other content creators. It's a single-page, dark, modern site built with
**Next.js + TypeScript + Tailwind CSS** — no database, no auth, no paid
APIs, no external backend.

Fork it, replace the placeholder content with your own in **one file**
(`src/config/creator.config.ts`), and deploy.

> **The default content is fictional.** "Jordan Reyes" is a made-up creator,
> the avatar and video thumbnails are free [picsum.photos](https://picsum.photos)
> placeholders, and every link points to a `.example` / placeholder address.
> Nothing in the repo is real personal data, and none of it should be — that
> keeps the template safe to fork. Replace it all before publishing your own.

## What's included

- Sticky, accessible navigation with a mobile menu
- Hero with your name, avatar and a short description
- "Latest videos" grid (YouTube thumbnails, with a styled fallback)
- Social media links (drawn as inline SVG icons — no icon library)
- About section
- Business contact section (a plain `mailto:` link, no backend)
- Footer
- Fully responsive, fast, dark-by-default design
- Basic SEO metadata (Open Graph / Twitter cards, canonical, robots)
- One-file customization (see below)

## Preview

Shown with the fictional default content. The desktop capture is the full
page top-to-bottom; the mobile one is the same site on a phone.

<table>
  <thead>
    <tr>
      <th align="center">Desktop</th>
      <th align="center">Mobile</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center" width="50%">
        <img src="assets/desktop.png" alt="CreatorPage on desktop" width="100%" />
      </td>
      <td align="center" width="22%">
        <img src="assets/mobile.png" alt="CreatorPage on mobile" width="100%" />
      </td>
    </tr>
  </tbody>
</table>

## Tech stack

| Piece    | Choice                              |
| -------- | ---------------------------------- |
| Framework | [Next.js](https://nextjs.org) (App Router) |
| Language  | TypeScript                         |
| Styling   | Tailwind CSS                       |
| Images    | `next/image` (optimized, lazy)     |
| Icons     | Hand-drawn inline SVG (zero deps)  |

There is no database, no authentication, no paid APIs and no external
backend.

## Getting started

You'll need [Node.js](https://nodejs.org) 18.18 or later.

```bash
# 1. Get the code (fork or clone your copy)
git clone https://github.com/your-username/CreatorPage
cd CreatorPage

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site ships with the
fictional example content ("Jordan Reyes") so it looks finished out of the box.
Edit `src/config/creator.config.ts` to make it yours.

## Making it yours

Open **`src/config/creator.config.ts`**. Everything about the site lives in
the exported `creator` object:

| What you want to change          | Field(s) in `creator.config.ts`     |
| -------------------------------- | ---------------------------------- |
| Creator name / handle / avatar   | `name`, `handle`, `avatar`         |
| What you make (one-liner + bio)  | `tagline`, `description`, `about`  |
| Social media links               | `socials`                          |
| Latest videos (YouTube)          | `videos`                           |
| Business email                   | `businessEmail`                   |
| Channel URL ("Watch" button)     | `channelUrl`                      |
| Website colors                   | `colors`                           |
| SEO / social share text          | `meta`                             |

You should not need to touch any component. A short guide to each field is
in the comment at the top of that file.

### Colors

`creator.colors` uses plain CSS color values (hex or `rgba(...)`):

```ts
colors: {
  background: "#0a0a0f", // page background
  surface: "#14141d",    // cards
  surfaceAlt: "#1d1d2a", // hover / nested cards
  text: "#f4f4f7",       // primary text
  muted: "#9aa2b4",      // secondary text
  accent: "#a855f7",     // brand accent
  accent2: "#4f46e5",    // gradient partner
  accentOn: "#ffffff",   // text that sits on accent
  border: "rgba(255,255,255,0.08)",
}
```

Change them and the whole site re-themes.

### Videos

Each entry in `creator.videos` needs at least a YouTube `id` (the part
after `watch?v=`). The card uses that ID to load the YouTube thumbnail and
to build the "watch" link. You can set a `duration`, a `publishedAt` label,
and optionally a custom `thumbnail` URL.

### Images and remote hosts

The template's default avatar points at [picsum.photos](https://picsum.photos)
(a free placeholder photo service) and video thumbnails point at
YouTube's `i.ytimg.com`. Both hosts are already allowed in
`next.config.ts`. If you use a different image source, add it to the
`images.remotePatterns` list in that file.

## Project structure

```
CreatorPage/
├─ src/
│  ├─ app/                 # Next.js App Router
│  │  ├─ layout.tsx       # Root layout: fonts, metadata, theme vars
│  │  ├─ page.tsx         # Home page: composes all sections
│  │  └─ globals.css      # Base styles + color CSS variables
│  ├─ components/         # Reusable section components
│  │  ├─ Header.tsx       # Sticky nav + mobile menu (client)
│  │  ├─ Hero.tsx
│  │  ├─ Videos.tsx       # "Latest videos" section
│  │  ├─ VideoCard.tsx    # One video tile (client, thumbnail fallback)
│  │  ├─ About.tsx
│  │  ├─ Contact.tsx
│  │  ├─ Footer.tsx
│  │  └─ Icons.tsx        # Inline SVG social/other icons
│  └─ config/
│     └─ creator.config.ts #  ← the file you customize
├─ .github/               # CI + issue templates
│  ├─ workflows/          # build check on push/PR
│  └─ ISSUE_TEMPLATE/     # bug report + feature request
├─ next.config.ts         # Image domains, Next options
└─ package.json
```

## Development

```bash
npm run dev    # dev server with hot reload
npm run build  # production build (also type-checks)
npm start      # serve the production build
npm run lint   # ESLint (Next core-web-vitals + TypeScript rules)
```

## Deploying

The site is fully static-friendly, so it deploys anywhere. See
[CONTRIBUTING.md](CONTRIBUTING.md#deployment) or the platform docs for
step-by-step. It works out of the box on:

- **Netlify** — framework preset: Next.js, build command `npm run build`,
  publish directory `.next` (or use their Next.js template).
- **Vercel** — native, no config needed.
- **GitHub Pages** — via `next export`-style static output (see
  [CONTRIBUTING.md](CONTRIBUTING.md#deployment)).

## Customizing beyond `creator.config.ts`

You can restyle or restructure freely. Components are small and isolated,
so you can add a section (e.g. a "Podcasts" block) by creating
`src/components/Podcasts.tsx` and adding it to `src/app/page.tsx`.

## License

[MIT](LICENSE.md). Use it, fork it, build on it — just leave the license in
place.
