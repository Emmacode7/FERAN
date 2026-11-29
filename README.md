# FERAN site
- `npm install` then `npm run dev` to preview; `npm run build` makes the static site in `out/`.
- Deploy: `npx wrangler login`, then `npm run deploy`. Attach feran.dev to the Worker in the Cloudflare dashboard.
- Add a project: copy a file in `content/projects/`, change `slug` and the text, rebuild. It appears at `/work/<slug>/`.
- Home page text lives in `content/home.html`. Images live in `public/`.
- To do: add `public/cv.pdf` and a download button; wire the contact form to a Worker; get approvals before publishing client work.
