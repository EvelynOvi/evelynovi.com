# Evelyn Oviangbede's portfolio

Next.js 16 App Router portfolio using TypeScript, React Server Components, Lora, and DM Sans. Read AGENTS.md before changes. npm is the package manager.

## Development
Run `npm install` and `npm run dev`. `npm run lint` checks lint rules. `npm run build` uses the supported Webpack pipeline, type-checks and exports production assets to `out/`.

## Visual direction
The approved warm editorial design uses ivory, deep ink, plum, and restrained lavender and peach surfaces. Lora headings pair with DM Sans interface text. The homepage, navigation avatar, and social cards use the original-colour portrait. Project covers are typographic treatments, not client screenshots. Hover motion respects reduced-motion preferences.

## Structure
- `app/page.tsx`: homepage.
- `lib/projects.ts`: approved project descriptions used by `app/work/[slug]/page.tsx`.
- `lib/learning.ts`: courses, providers, and status.
- `app/resume/page.tsx`: current résumé with print styling. Client Components handle the print button and the active navigation marker.
- `lib/site.ts`: public contact links, origin, and page metadata.
- `app/social.png/route.tsx`: static Open Graph card.
- `app/sitemap.ts` and `app/robots.ts`: crawler metadata.

## Publishing
The app uses static export: Server Components render during the build. `.openai/hosting.json` declares `out/` as the public output. Private Sites hosting requires sign-in and is not publicly indexable. Update `site.url` and rebuild before moving to a different domain. A public release requires review of current role titles, learning status, project descriptions, and the résumé.

The résumé uses the latest supplied corrections. The original CV PDF is not served because its employment history and combined 85% metric are outdated. Browser printing can save the updated résumé as PDF.

No client code, screenshots, or internal artifacts are included. No analytics or contact-form service is configured; contact links use email, LinkedIn, and GitHub.
