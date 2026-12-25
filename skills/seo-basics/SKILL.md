---
name: seo-basics
description: Checks and sets up a website so search engines and AI search can find, understand and show it, covering indexing, titles, descriptions, headings, internal links, sitemap, robots.txt, canonical links, structured data, local business details, moving a site without losing traffic, and Search Console, with a checker script. Use when the user asks about SEO, Google, search ranking, being found online, AI search visibility, sitemaps, schema or metadata, or is about to launch or move a site. For how shared links look, use frontend-details.
---

# SEO Basics

Make sure good pages can be found, understood and trusted. There are no tricks here, because the lasting work is clear pages that answer what people search for.

## Workflow

1. **Check that it can be found.** Run the checker below, and read `robots.txt`, the sitemap and the server's HTML.
2. **List the pages and what each one is for.** One main question or need per page.
3. **Fix blocking faults first,** then titles and headings, then content gaps, then structured data.
4. **Ask before changing** web addresses, redirects, or `noindex` and `robots.txt` rules on a live site. A mistake there can remove pages from search.
5. **Set up Search Console** with the user, then report.

[scripts/check-seo.mjs](scripts/check-seo.mjs) reads a site's pages and lists problems. It needs Node.js 18 or later and nothing else.

```bash
node path/to/seo-basics/scripts/check-seo.mjs https://example.com
```

It follows links on the same site, up to 50 pages. Run it only on a site the user owns or may test.

## 1. Can it be found?

- **The words are in the HTML the server sends.** Use "View source", not the inspector. If the page is empty until a script runs, use server rendering or a static build.
- **Nothing blocks it.** Look for `noindex` left over from a test site, `Disallow: /`, a password or a bot challenge.
- **Real links.** Every page can be reached through `<a href>`, not only by search, buttons or filters.
- **One address per page.** Choose with or without `www`, `https`, and one style of trailing slash. Redirect the rest with a 301.
- **Honest status codes.** Missing pages return 404, not a 200 page that says "not found" or a jump to the homepage.

```text robots.txt
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```
```xml sitemap.xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://example.com/</loc><lastmod>2026-01-15</lastmod></url>
  <url><loc>https://example.com/chair-repair</loc><lastmod>2026-01-10</lastmod></url>
</urlset>
```

List only pages that should appear in search. Use the real date of the last meaningful change. `robots.txt` does not hide a page: use `noindex` or a login for that, and never list secret addresses in it.

## 2. Is it clear what it is about?

| Part | Write |
| --- | --- |
| **Title** | The topic in the visitor's words, then the brand. Unique, about 50–60 characters. "Chair repair in Leeds \| Oak & Cane" |
| **Description** | A true summary with a reason to visit, about 120–155 characters. It does not raise the ranking, and Google may show other text |
| **`<h1>`** | The page's subject. It may differ from the title |
| **Address** | Short words with hyphens: `/chair-repair`. Do not change good ones |
| **Links** | Words that say where they go: "see our repair prices", not "click here" |
| **Images** | Useful `alt` text, real file names, and a caption where it helps |

```html
<title>Chair repair in Leeds | Oak &amp; Cane</title>
<meta name="description" content="Send a photo of your chair and get a repair price in two working days. Caning, joints and upholstery by hand.">
<link rel="canonical" href="https://example.com/chair-repair">
```

## 3. Is it worth finding?

- **Answer first.** The first paragraph gives the answer, and the rest gives the detail.
- **Say what only you can.** Real prices, photos, results, methods and mistakes. A page that repeats what others wrote gives nobody a reason to pick it.
- **Show who is behind it.** Name, contact details, experience and the date of the last update.
- **Join up related pages** with links in the text.
- **Merge or improve thin pages** instead of making many near-copies for each town or keyword.

## 4. Structured data

It tells search engines what things are. It can allow richer results, but does not guarantee them. Mark up only what visitors can see on the page.

| Page | Type |
| --- | --- |
| Homepage | `Organization`, or the closest `LocalBusiness` type |
| Product | `Product` with `Offer` |
| Article or post | `Article` |
| Page inside a section | `BreadcrumbList` |
| Event, recipe, job | `Event`, `Recipe`, `JobPosting` |

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "name": "Oak & Cane",
  "url": "https://example.com/",
  "telephone": "+44 113 496 0000",
  "address": { "@type": "PostalAddress", "streetAddress": "1 Example Street", "addressLocality": "Leeds", "postalCode": "LS1 1AA", "addressCountry": "GB" },
  "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "17:00" }]
}
</script>
```

- **Do not add FAQ markup for Google.** It stopped showing FAQ results in May 2026. A questions section is still good for visitors. HowTo results ended earlier.
- **Never mark up invented or copied reviews,** or ratings that the page does not show.
- Google changes the supported types often. Check its [current list](https://developers.google.com/search/docs/appearance/structured-data/search-gallery), then test the page with its Rich Results Test.

## 5. Local businesses

Name, address, phone number and opening hours must match on the site, Google Business Profile and other listings. Put them in text, not in a picture. Ask real customers for reviews, never pay for or write them, and answer the ones that arrive.

## 6. AI search

For Google, [the same work counts](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). It says its AI features need no special files, markup or rewriting, and that includes `llms.txt`. Other AI services make their own rules. Whether to allow their crawlers in `robots.txt` is the user's decision: explain the choice between being found there and keeping content out of it.

## 7. Moving a site

1. List every current address, from the sitemap, Search Console and analytics.
2. Map each one to its closest new page.
3. Redirect with 301, in one step, and keep the redirects for at least a year. Do not send everything to the homepage.
4. Update internal links, canonical links and the sitemap.
5. On launch day, remove the test site's `noindex`, then test 20 old addresses by hand.
6. Watch Search Console every week for two months. Some movement is normal.

## Do not

- Promise a position, a date or an amount of traffic.
- Hide text, repeat keywords, buy links, or publish large amounts of unchecked generated text.
- Change or delete pages that already bring visitors without looking at the data first.
- Add tracking without checking what consent the law requires. See `security-audit`.

## Report format

| Page | Problem | Effect | Fix | Status |
| --- | --- | --- | --- | --- |

Then list what the user must do, such as verifying Search Console, claiming the business profile or supplying facts, and what was not checked. New pages can take days or weeks to appear.
