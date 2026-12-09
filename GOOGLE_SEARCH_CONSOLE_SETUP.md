# Google Search Console & Indexing Setup Guide

Domain: `https://tadessegarage.pro.et/`
Business: **Tadesse Asfaw Getahun Garage** (`Kebele 15, Gondar, Ethiopia`)

## 1. Deploy the Production Build
Run `npm run build` and deploy the entire `dist/` directory to your web host (cPanel/Apache, Vercel, Netlify, or Cloudflare Pages).

Verify these URLs respond with HTTP `200 OK` over HTTPS:
- `https://tadessegarage.pro.et/`
- `https://tadessegarage.pro.et/am/`
- `https://tadessegarage.pro.et/services/`
- `https://tadessegarage.pro.et/services/general-car-repair/`
- `https://tadessegarage.pro.et/services/vehicle-maintenance/`
- `https://tadessegarage.pro.et/services/engine-repair/`
- `https://tadessegarage.pro.et/services/automotive-diagnostics/`
- `https://tadessegarage.pro.et/services/brake-system-repair/`
- `https://tadessegarage.pro.et/services/suspension-and-steering-repair/`
- `https://tadessegarage.pro.et/services/electrical-system-repair/`
- `https://tadessegarage.pro.et/guides/`
- `https://tadessegarage.pro.et/robots.txt`
- `https://tadessegarage.pro.et/sitemap.xml`

Also verify `http://tadessegarage.pro.et/` and `https://www.tadessegarage.pro.et/` redirect `301` to `https://tadessegarage.pro.et/`.

## 2. Connect Domain to Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) and sign in with your Google account.
2. Click **Add property** -> choose **Domain** (`tadessegarage.pro.et`, recommended so all subdomains/protocols are covered) OR **URL prefix** (`https://tadessegarage.pro.et/`).
3. Verify ownership:
   - **DNS TXT record (recommended for Domain property):** Add the TXT record provided by Google to your `.pro.et` DNS settings.
   - **HTML meta tag (for URL prefix):** Copy the `<meta name="google-site-verification" content="..." />` tag into `index.html` (replacing the commented placeholder near the top of `<head>`), run `npm run build`, and redeploy `dist/`.
   - **HTML file upload:** Place Google's `googleXXXXXXXX.html` file inside `public/`, run `npm run build`, and redeploy `dist/`.

## 3. Submit Your XML Sitemap & Request Indexing
1. In Google Search Console, open **Sitemaps** in the left menu.
2. Enter `sitemap.xml` (full URL: `https://tadessegarage.pro.et/sitemap.xml`) and click **Submit**.
3. Open **URL Inspection** at the top, inspect `https://tadessegarage.pro.et/`, and click **Request Indexing**.
4. Repeat **Request Indexing** for `https://tadessegarage.pro.et/am/` and your priority service pages (`/services/engine-repair/`, `/services/automotive-diagnostics/`, `/services/general-car-repair/`).

## 4. Validate Structured Data & Local Authority
- Test `https://tadessegarage.pro.et/` in [Google Rich Results Test](https://search.google.com/test/rich-results) to confirm `AutoRepair`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, and `Article` schemas are valid.
- Claim/manage your **Google Business Profile** linked to `https://maps.app.goo.gl/QXPx436gKsKPYPZY8` with matching Name (`Tadesse Asfaw Getahun Garage`), Address (`Kebele 15, Gondar, Ethiopia`), Phone (`+251 91 196 3302`), Website (`https://tadessegarage.pro.et/`), and Hours (`Monday–Sunday 8:00 AM – 6:00 PM`).
