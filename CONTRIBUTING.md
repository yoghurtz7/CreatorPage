# Contributing to CreatorPage

Thanks for helping out! CreatorPage is meant to stay a template that's easy to
read and fork, so the bar for a useful PR is: **small, focused, and easy to
review.**

## Ground rules

- One concern per PR. If a PR mixes "add a podcast section" with "fix the
  mobile menu", split it.
- Don't add new dependencies unless they genuinely earn their place. The
  whole point of the template is that it has (almost) none.
- Don't put real personal data, API keys or secrets in the repo. The default
  `creator.config.ts` uses a fictional creator and placeholder images for this
  reason — keep it that way.
- Match the existing code style (Prettier-free, single quotes where the project
  uses them, 2-space indent, TypeScript strict).
- Run the checks locally before opening a PR (below).

## Workflow

1. Fork the repo and create a branch off `main`:

   ```bash
   git checkout -b my-feature
   ```

2. Make your change.

3. Run the checks:

   ```bash
   npm install
   npm run lint
   npm run build
   ```

4. Commit with a clear message, push your branch and open a pull request
   against `main`.

## What's a good first contribution?

- Adding a new reusable component and a matching section (e.g. a "Podcasts"
  block) — keep it self-contained and driven by `creator.config.ts`.
- Improving accessibility (focus styles, `aria` labels, contrast).
- Expanding `creator.config.ts` with a new optional field the components use.
- Docs: fixing typos, adding a screenshot, expanding the field reference.

## Deployment

The site is fully static-friendly. Notes for the common targets:

- **Vercel** — connect the repo, framework: Next.js, no config needed.
- **Netlify** — framework preset "Next.js"; build command `npm run build`;
  publish directory `.next`. (Or use the "Deploy to Netlify" import.)
- **GitHub Pages** — for a static export, set `output: "export"` in
  `next.config.ts` temporarily and publish the `out/` directory. (If you use
  dynamic routes, static export needs `generateStaticParams`.)

## Reporting problems or ideas

- Use the [bug report](.github/ISSUE_TEMPLATE/bug-report.md) template for
  bugs, with the "Steps to reproduce" filled in.
- Use the [feature request](.github/ISSUE_TEMPLATE/feature-request.md)
  template for ideas.
- Search existing issues first to avoid duplicates.
