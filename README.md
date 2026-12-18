# Randy Mulinge Voti — Professional Website

A responsive, static professional marketing website for GitHub and Cloudflare Pages.

## Included
- Professional landing page and service descriptions
- ICT training, AI/cloud, cybersecurity, web/app development, systems support, career guidance
- Google Cloud Skills profile link
- OWASP Nairobi Security Insights WhatsApp channel
- CV-by-request contact links (the CV is not included in this public site)
- Contact/comments form that prepares an email in the visitor's email application
- Basic SEO metadata, Person structured data, sitemap, robots.txt, social preview and security headers

## Before publishing — important
1. Search for `YOUR-DOMAIN.example` in `index.html`, `robots.txt`, and `sitemap.xml`. Replace it with your actual domain. If you do not have a custom domain yet, you can initially remove the canonical and sitemap URLs or update them after Cloudflare gives you the Pages URL.
2. The Credentials section links to your public Credly badge profile: `https://www.credly.com/users/randy-voti/badges/credly`. Confirm that the profile displays the badges you want prospective clients and employers to see.
3. Check all wording, service offerings, contact details and credentials before launch.
4. Add a professional headshot only if you wish; the current design intentionally uses a simple RV monogram rather than a stock photograph.

## Contact form behaviour
The form uses `mailto:` and opens the visitor's configured email app with their message addressed to both supplied email addresses. It does **not** silently send email, store submissions, or use a third-party form processor. If you later want reliable website-hosted form delivery, connect a mail/form service or configure a Cloudflare Pages Function with an email provider.

## Publish with GitHub
1. Create a new GitHub repository, for example `randy-voti-professional-website`.
2. Extract this ZIP on your computer or phone.
3. Upload the **contents** of this folder (so `index.html` is at the repository root), not the ZIP file itself.
4. Commit the files to the repository.
5. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
6. Select the repository and use:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` (or `.` if the dashboard requires a relative path)
7. Save and deploy. This is a static site; no Node build or database is required.

## Publish by direct upload to Cloudflare Pages
1. Extract the ZIP.
2. Open **Workers & Pages → Create → Pages → Direct Upload**.
3. Upload the extracted folder contents (not the ZIP archive, if the dashboard asks for a folder).
4. Deploy. You can later attach a custom domain in the Pages project settings.

## Search visibility checklist
- Use a descriptive site title and meta description (already included).
- Replace the placeholder domain in canonical, sitemap and social metadata.
- Add the final site URL to Google Search Console and request indexing.
- Keep the site public and accessible to search crawlers.
- Share the URL from professional profiles and relevant directories.
- Search engines do not guarantee rankings; visibility builds over time and depends on useful content, links, location/service relevance and site quality.

## Privacy and CV
No CV file, identity document, personal identification number, police clearance document or private credential dashboard link is included in this site. Visitors can request the CV through the contact links.
