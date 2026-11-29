# Bridal Makeup Studio (Next.js, static export)

## Run locally
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # creates the static site in /out

## Edit your business info
Everything (name, phone, WhatsApp, address, hours, prices, packages, reviews) is in `src/config/siteConfig.js`.
WhatsApp number format: country code + number, digits only (e.g. 919876543210).

## Add photos
Copy images into `public/images/` and set paths in siteConfig.js, e.g. `heroImage: '/images/hero.jpg'`,
service `image`, gallery `src`. Empty values show soft placeholder tiles. Use photos you own or have a licence for.

## Deploy free on Netlify
Option A (drag and drop): run `npm run build`, open app.netlify.com/drop and drop the `out` folder.
Option B (auto-updates): push this project to GitHub, in Netlify choose "Add new site > Import from Git".
`netlify.toml` already sets build command `npm run build` and publish folder `out`.
You get a free `yourname.netlify.app` URL. Then set `siteUrl` in siteConfig.js to it (for sitemap and sharing).

## Updating later
Edit siteConfig.js, run `npm run build`, redeploy (drop `out` again, or push to GitHub).
No environment variables are needed.
