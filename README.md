# Randy Mulinge Voti — Professional Website

A responsive professional profile and service website positioning Randy Mulinge Voti around practical ICT expertise, computer training, responsible AI, cybersecurity education, consultancy, digital transformation, software development and IT support.

## Included
- Four clear service areas: Computer & ICT Training; Consultancy & Advisory; Software & App Development; Computer & IT Support.
- Training topics covering computer packages, Windows, Linux, Microsoft Office, Python, Java, HTML/CSS/JavaScript, accounting packages, AI, cybersecurity, networking and cloud fundamentals.
- Individual and organisational consultancy, including ICT career guidance, cybersecurity, AI adoption and digital transformation.
- Contact calls-to-action in every service area.
- Review and star-rating submission form. Reviews are emailed for moderation and are not published automatically; no fabricated testimonials or ratings are shown.
- Futuristic technology artwork used in the RV brand mark and hero visual.
- Search metadata, canonical URL, structured Person/OfferCatalog data, robots.txt and sitemap.xml.
- CV remains private and available by request.

## Important form behaviour
This is currently a static website. Enquiry and review forms prepare a message addressed to `randy.voti@owasp.org` using the visitor's default email application. The visitor must review and press Send. The site does not silently collect email addresses, store submissions, or send messages in the background. For dependable automatic notifications and stored reviews, connect a server-side form endpoint or Cloudflare Worker with an email provider and a review database; keep API keys and secrets server-side.

A website cannot identify a visitor's email address merely because they visit. For privacy-conscious traffic statistics, enable Cloudflare Web Analytics in the Cloudflare dashboard. Individual visit alerts are not enabled in this static build.

## Deploy with Cloudflare
1. Download and extract the ZIP.
2. Upload the contents (not the enclosing folder) to the existing Cloudflare Pages/Workers static assets project used by the current site.
3. Keep the existing deployed project and URL. Do not create a new project unless you intend to change the website address.
4. Test the home page, navigation, all four service CTAs, enquiry form, review form, mobile layout and asset loading.

## Search engine indexing
The canonical URL, `robots.txt` and `sitemap.xml` are set to:
`https://randy-voti-professional-website.coreedge.workers.dev/`

After deploying this updated build:
1. Open Google Search Console and add the exact site URL as a URL-prefix property.
2. Verify ownership using one of the verification methods Google offers. This step requires access to the site/Cloudflare configuration or another supported verification method.
3. Open **Sitemaps** and submit `sitemap.xml`.
4. Use **URL Inspection** for the homepage and choose **Request indexing**.
5. Monitor the Page Indexing report. Crawling and indexing can take days or weeks and are not guaranteed.

Google references:
- https://support.google.com/webmasters/answer/7451001
- https://support.google.com/webmasters/answer/9012289

## Before launch
- Confirm the wording and service list, especially the specific accounting software packages and hardware services you intend to offer.
- Add only genuine client reviews after checking that the reviewer has agreed to publication.
- Do not claim vendor accreditation or certifications that you do not hold.
