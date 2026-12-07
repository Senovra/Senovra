# Senovra website (v2)

Next.js (static export), TypeScript, Tailwind CSS and Motion. Hosted on GitHub Pages.

## Run it

```powershell
npm run dev        # development server at http://localhost:3000
npm run build      # production build into the "out" folder
npx serve out      # preview the production build locally
npm run check:assets   # list which Cloudinary slots are filled
```

## The files you edit

| What you want to change | File |
| --- | --- |
| Turn maintenance mode on or off | `src/config/maintenance.ts` |
| Paste Cloudinary image and video links | `src/config/cloudinary-assets.ts` |
| Contact details, form key, site URL | `src/config/site.ts` |
| Menu and footer links | `src/config/navigation.ts` |
| Wording | `src/content/*.ts` |
| Project status, technologies, descriptions | `src/content/projects.ts` |
| Service wording and technologies | `src/content/services.ts` |

## Maintenance mode

1. Open `src/config/maintenance.ts` and change `MAINTENANCE_MODE` to `true`.
2. Commit and push. The site redeploys in about two minutes and every page shows the maintenance screen.
3. Change it back to `false` and push again when you are done.

You can preview the screen at `/maintenance/` at any time.

## Adding images and videos

Copy an asset's URL from Cloudinary and paste it between the quotes of the matching `src: ""` in `cloudinary-assets.ts`. Do not add sizes or effects: the site optimises everything.

To add gallery images for a project, replace its `gallery: emptyGallery("...")` line with your own list:

```ts
gallery: [
  { src: "https://res.cloudinary.com/css2xcvk/image/upload/v123/screen-1.png", alt: "GIARA Investments: services page" },
  { src: "https://res.cloudinary.com/css2xcvk/image/upload/v123/screen-2.png", alt: "GIARA Investments: contact page" },
],
```

Offscript is restricted: leave its gallery empty and do not add a video.

## Contact form

Create a free account at web3forms.com, copy your access key into `contactForm.accessKey` in `src/config/site.ts`. Until then the form offers an email link instead. The key is designed to be public.

## SEO, GEO and AEO

- Structured data (JSON-LD) on every page: Organization, WebSite, Service, FAQ, Breadcrumb, project pages.
- `robots.txt` explicitly allows major AI crawlers. `sitemap.xml`, `llms.txt` and `llms-full.txt` are generated from the content files.
- FAQ answers are plain text in the page, so search engines and AI assistants can read them.
- Update `src/config/site.ts` verification codes after setting up Google Search Console and Bing Webmaster Tools.

## Deployment

Do not push to `senovra.github.io` until launch (Stage 6). The workflow in `.github/workflows/deploy.yml` deploys on push to `main`.