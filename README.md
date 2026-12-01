# KranbsTour public website

The existing Next.js App Router frontend renders published travel content from the adjacent Laravel project. The homepage, destination pages, tour details, blog and contact routes retain their existing layouts and public URLs.

## Run locally

Start the Laravel backend and database using the [backend setup](../kranbstour_backend/README.md). Then run:

```powershell
Copy-Item .env.example .env.local  # First setup only
npm ci
npm run dev
```

The default API endpoint is `http://127.0.0.1:8000/api/v1`. Set `LARAVEL_API_URL` if using a different server. `SITE_URL` is the canonical public origin used by site metadata and the sitemap.

Server rendering reads fresh catalog data on each request. Browser submissions go through the Next.js contact, tour enquiry and newsletter routes. The blog's search and pagination use the versioned blog feed through a same-origin proxy.

To verify the production build and start it locally:

```powershell
npm run build
npm start
```
