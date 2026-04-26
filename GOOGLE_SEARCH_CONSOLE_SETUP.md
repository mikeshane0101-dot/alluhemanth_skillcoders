# Google Search Console - Complete Setup Guide for Skill Coders

## Overview
Google Search Console (GSC) is essential for:
- ✅ Submitting your sitemap to Google
- ✅ Monitoring indexing status
- ✅ Viewing search queries driving traffic
- ✅ Identifying and fixing issues
- ✅ Improving visibility in search results

---

## Step 1: Access Google Search Console

1. Go to: https://search.google.com/search-console
2. Sign in with your Google Account
   - If you don't have one, create a free Gmail account
3. Click "Start now"

---

## Step 2: Add Your Website Property

### Option A: Add Domain Property (Recommended)
Best for: Protecting the entire domain (including www and non-www)

1. Click on the property type selector
2. Select **"Domain"**
3. Enter: `skillcoders.com` (without https:// or www)
4. Click **"Continue"**
5. You'll receive DNS verification record
6. Add to your domain registrar's DNS settings
7. Click **"Verify"** in GSC

### Option B: Add URL Prefix Property
Best for: Specific subdomains or paths

1. Click on the property type selector
2. Select **"URL prefix"**
3. Enter: `https://www.skillcoders.com/`
4. Click **"Continue"**
5. Choose verification method (below)

---

## Step 3: Verify Domain Ownership

### Verification Method 1: DNS TXT Record (Recommended)

**Provider: GoDaddy**
1. Go to your GoDaddy domain manager
2. Navigate to "Manage DNS"
3. Click "Add record"
4. Select "TXT" record type
5. In name field: leave blank or enter "@"
6. In value field: paste the verification string from GSC
7. Click "Save"
8. Return to GSC and click "Verify"
9. Wait 10-30 minutes for DNS propagation

**Provider: Namecheap**
1. Login to Namecheap
2. Go to "Manage Domains"
3. Click "Manage" next to your domain
4. Click "Advanced DNS"
5. Click "Add New Record"
6. Select "TXT Record"
7. Host: leave blank or "@"
8. Value: paste verification string
9. TTL: 3600
10. Click checkmark
11. Return to GSC and click "Verify"

**Provider: Other Registrars**
- Same general process
- Look for "DNS Management" or "DNS Settings"
- Add TXT record with provided string

### Verification Method 2: Google Analytics

1. Click **"Google Analytics"**
2. You must have Google Analytics property for your site
3. GSC will check your Analytics connection
4. Click **"Verify"**

### Verification Method 3: HTML File Upload

1. Click **"HTML file"**
2. Download the verification HTML file
3. Upload to your website's root directory: `/skillcoders-verification-xyz.html`
4. Ensure file is publicly accessible
5. Click **"Verify"** in GSC

### Verification Method 4: Google Tag Manager

1. Click **"Google Tag Manager"**
2. Enter your GTM Container ID (e.g., GTM-XXXXXXXXX)
3. Click **"Verify"**

---

## Step 4: Submit Your Sitemap

### After Verification:

1. In GSC sidebar, click **"Sitemaps"**
2. Under "Add a new sitemap" field, enter:
   ```
   sitemap.xml
   ```
3. Click **"Submit"**
4. GSC will verify the sitemap

### Additional Sitemaps to Submit:
```
sitemap.xml
sitemap-courses.xml
sitemap-static.xml
```

---

## Step 5: Configure Robots.txt

1. In GSC sidebar, click **"Excluded by 'noindex'"** or **"Coverage"**
2. Check if your robots.txt is properly configured
3. If issues appear, fix in `public/robots.txt`:

```txt
# Current Skill Coders robots.txt location
# File: public/robots.txt
```

---

## Step 6: Configure Your Website Settings

### Set Preferred Domain:
1. Click **"Settings"** (gear icon)
2. Select **"Verified sites"**
3. Choose preferred domain variant:
   - `www.skillcoders.com` OR
   - `skillcoders.com`
4. This prevents duplicate content issues

### Set Crawl Rate:
1. In Settings, find **"Crawl rate"**
2. Leave default unless you experience server issues
3. Higher rate = faster indexing but more server load

---

## Step 7: Mobile Usability Check

1. In GSC, go to **"Mobile Usability"**
2. Review any issues found
3. Your site should show: ✅ No issues (Tailwind CSS ensures mobile responsiveness)

---

## Step 8: Monitor Indexing Status

### Check Coverage Report:
1. Click **"Coverage"** in sidebar
2. Should show:
   - 🟢 **Valid** - Pages successfully indexed
   - 🟡 **Valid with warnings** - Indexed but has issues
   - 🔴 **Error** - Pages not indexed

### Fix Common Issues:
- **Crawled but not indexed**: Content too thin or duplicate
- **Submitted URL not found**: Page deleted or blocked
- **Alternate page with different canonical**: Use consistent canonical URLs
- **Blocked by robots.txt**: Verify robots.txt allows crawling
- **Redirect error**: Fix redirect chains

---

## Step 9: Structured Data Validation

1. Go to **"Enhancements"** or **"Rich Results"**
2. Review any structured data issues
3. Your schema markup should appear as:
   - ✅ EducationalOrganization
   - ✅ WebSite
   - ✅ BreadcrumbList
   - ✅ Course (for course pages)
   - ✅ FAQPage (for FAQ sections)

### Test Structured Data:
1. Use [Google Rich Results Test](https://search.google.com/test/rich-results)
2. Enter: `https://www.skillcoders.com`
3. Should show valid schema markup
4. Address any warnings

---

## Step 10: Monitor Search Performance

### View Search Performance Data:
1. Click **"Performance"** in sidebar
2. Monitor key metrics:
   - **Clicks**: Number of clicks from search results
   - **Impressions**: Times your site appeared in results
   - **CTR**: Click-through rate (target: 3-5%)
   - **Avg. Position**: Average ranking position

### Optimize Performance:
- Pages with low CTR: Improve meta description (more compelling)
- Pages with high impressions but low clicks: Improve title/description
- Pages ranked 11-30: Optimize content, add more keywords
- Pages not appearing: Increase backlinks, improve content

---

## Step 11: Configure Core Web Vitals

1. Go to **"Core Web Vitals"** (or **"Page Experience"**)
2. Monitor:
   - 🟢 **Good**: Green status
   - 🟡 **Needs Improvement**: Yellow status
   - 🔴 **Poor**: Red status

### Metrics to Improve:
- **Largest Contentful Paint (LCP)**: < 2.5 seconds
- **First Input Delay (FID)**: < 100 milliseconds
- **Cumulative Layout Shift (CLS)**: < 0.1

### Your Site Should Be Good Because:
- ✅ Vite for fast builds and bundling
- ✅ Tailwind CSS for optimized styles
- ✅ React lazy loading for code splitting
- ✅ Image optimization ready

---

## Step 12: Request Indexing

### Manually Request Indexing:
1. Go to **"URL Inspection"**
2. Paste important URLs:
   - https://www.skillcoders.com
   - https://www.skillcoders.com/courses
   - https://www.skillcoders.com/about
   - https://www.skillcoders.com/pricing
3. Click **"Request Indexing"**
4. Google will crawl within 24-48 hours

### Bulk Request via Sitemap:
1. Submit sitemap.xml (done in Step 4)
2. All pages in sitemap will be queued for indexing

---

## Step 13: Link Analysis

### View Inbound Links:
1. Click **"Links"** → **"External links"**
2. See which sites link to yours
3. Identify high-authority links
4. Reach out to broken link builders

### View Internal Links:
1. Click **"Links"** → **"Internal links"**
2. Identify well-linked pages
3. Add more internal links to important pages
4. Improve site structure

---

## Step 14: Manual Actions Check

1. Click **"Manual Actions"** (if available)
2. If no issues: ✅ "No manual actions detected"
3. If issues exist:
   - Review the issue details
   - Fix the problem
   - Request reconsideration

---

## Step 15: Additional Monitoring Tools

### Integrate with Google Analytics:
1. In GSC, go to **"Settings"**
2. Click **"Associated Google Analytics property"**
3. Connect your GA4 property
4. Now track search traffic alongside user behavior

### Integrate with Google Tag Manager:
1. Create GTM property for `skillcoders.com`
2. Add GTM tracking code to index.html:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```
3. Track important events:
   - Course enrollments
   - Quiz attempts
   - Downloads
   - Contact form submissions

---

## Troubleshooting GSC Issues

### Issue: "Page with redirect" Error
**Solution:**
1. Use direct URLs, not redirects
2. Update sitemap.xml with final URLs
3. Resubmit sitemap

### Issue: "Soft 404 Error"
**Solution:**
1. Content is too thin (add 300+ words)
2. Page has no main content
3. Add proper heading structure

### Issue: "Blocked by robots.txt"
**Solution:**
1. Check public/robots.txt
2. Ensure URLs aren't blocked
3. Fix: `Disallow: /` should not apply to content pages

### Issue: Pages Not Indexed
**Solution:**
1. Submit through URL Inspection
2. Wait 48-72 hours
3. Check if canonical URL is correct
4. Verify page isn't noindexed
5. Ensure enough content (300+ words)

---

## Monthly Action Checklist

- [ ] Review Search Performance report
- [ ] Check Coverage report for new errors
- [ ] Verify no manual actions present
- [ ] Monitor Core Web Vitals
- [ ] Request indexing for new pages
- [ ] Analyze top keywords and CTR
- [ ] Check for security issues
- [ ] Review Mobile Usability
- [ ] Update sitemap with new content
- [ ] Check backlink profile

---

## Expected Timeline to First Page

| Timeline | Milestones |
|----------|-----------|
| Week 1 | Indexed in Google |
| Week 2-3 | Pages appear in search results |
| Week 4-8 | Some keywords on page 2-3 |
| Month 3-4 | Keywords moving to page 1 |
| Month 6+ | Established rankings, consistent traffic |

---

## Important Links

- **Google Search Central**: https://developers.google.com/search
- **GSC Help**: https://support.google.com/webmasters
- **Mobile Friendly Test**: https://search.google.com/test/mobile-friendly
- **Rich Results Test**: https://search.google.com/test/rich-results
- **Schema Markup Validator**: https://validator.schema.org
- **Google Analytics**: https://analytics.google.com
- **Google Tag Manager**: https://tagmanager.google.com

---

## Quick Summary

✅ **Completed Setup for Skill Coders:**
- Sitemap.xml created and ready to submit
- Robots.txt optimized
- Schema markup (JSON-LD) in place
- Meta tags enhanced
- Core Web Vitals ready (Vite optimized)

⏭️ **Next Steps YOU Need to Do:**
1. Add domain to Google Search Console
2. Verify domain ownership
3. Submit sitemap.xml
4. Monitor indexing progress
5. Analyze search performance monthly

---

**Last Updated**: April 26, 2026
**Status**: Ready for GSC Setup ✅
