# Testing Guide - Next.js SEO Blog Platform

## Quick Start

### Docker Deployment
1. Open Command Prompt
2. Navigate to project: `cd "c:\Users\devas\OneDrive\Desktop\nextjs-seo-blog"`
3. Run: `docker-compose up --build -d`
4. Wait ~2 minutes for build and health check
5. Open browser to: http://localhost:3000

## Testing Checklist

### ✅ Core Requirements (1-12)

#### 1. Docker Containerization
- [ ] Run `docker-compose ps` and verify service is healthy
- [ ] Visit http://localhost:3000 and app loads
- [ ] Run `docker-compose logs web` to check no errors

#### 2. .env.example File
- [ ] File exists at repository root
- [ ] Contains `NODE_ENV`, `PORT`, `BASE_URL`
- [ ] No secrets or private keys

#### 3. Homepage (Requirement 3)
- [ ] Visit http://localhost:3000
- [ ] Verify element with `data-testid="post-list"` exists
- [ ] Verify at least one element with `data-testid="post-card-*"` exists
- [ ] Verify "Read More" button with `data-testid="read-more-*"` exists
- [ ] Inspector: Right-click → Inspect → Search for data-testid attributes

#### 4. Blog Listing Page (Requirement 4)
- [ ] Visit http://localhost:3000/blog
- [ ] Verify `data-testid="post-list"` container
- [ ] Count posts - should see 10 on first page
- [ ] Verify `data-testid="pagination"` exists (7+ posts trigger this)
- [ ] Verify pagination buttons: `pagination-next`, `pagination-prev`, `pagination-page-*`
- [ ] Click "Next" button → verify page 2 loads
- [ ] Verify URL shows `?page=2`

#### 5. Blog Post Pages (Requirement 5)
- [ ] Visit http://localhost:3000/posts/getting-started-with-nextjs
- [ ] Verify `data-testid="blog-post"` on main container
- [ ] Verify `data-testid="post-title"` on h1 heading
- [ ] Verify `data-testid="post-content"` on content area
- [ ] Verify `data-testid="reading-time"` shows something like "5 min read"
- [ ] Content should load properly

#### 6. MDX Rendering (Requirement 6)
- [ ] Visit any blog post
- [ ] Verify markdown renders as HTML (headings, bold, lists)
- [ ] Inspect `data-testid="code-block"` exists in posts with code
- [ ] Verify code blocks have proper formatting

#### 7. Image Optimization (Requirement 7)
- [ ] Visit blog post pages
- [ ] Any images should have `data-testid="optimized-image"`
- [ ] Inspect image element → should see srcset and sizes attributes

#### 8. SEO Meta Tags (Requirement 8)
- [ ] Right-click any page → View Page Source
- [ ] Verify `<title>` tag present
- [ ] Verify `<meta name="description"` present
- [ ] Verify `<meta property="og:title"` present
- [ ] Verify `<meta property="og:description"` present
- [ ] Verify `<meta name="twitter:card"` with value "summary_large_image"

#### 9. Sitemap Generation (Requirement 9)
- [ ] Visit http://localhost:3000/sitemap.xml
- [ ] Verify XML file loads (not 404)
- [ ] Verify contains `/` (homepage)
- [ ] Verify contains `/blog`
- [ ] Verify contains `/posts/*` entries for all posts
- [ ] Verify proper XML structure with `<loc>` tags

#### 10. RSS Feed Generation (Requirement 10)
- [ ] Visit http://localhost:3000/rss.xml
- [ ] Verify XML file loads (not 404)
- [ ] Verify valid RSS structure
- [ ] Verify `<channel>` tag with title, link, description
- [ ] Verify `<item>` entries for blog posts
- [ ] Verify each item has title, link, description, pubDate

#### 11. Theme Toggle (Requirement 11)
- [ ] Look for element with `data-testid="theme-toggle"`
- [ ] Click the button (🌙 or ☀️ icon)
- [ ] Verify `<html>` tag now has `data-theme="dark"` or removed
- [ ] Verify page colors change (dark mode activated/deactivated)
- [ ] Refresh page → verify theme persists (in localStorage)
- [ ] Click again → verify theme toggles back

#### 12. 404 Page (Requirement 12)
- [ ] Visit http://localhost:3000/nonexistent-page
- [ ] Verify page returns 404 status
- [ ] Verify element with `data-testid="not-found-message"` exists
- [ ] Verify page displays "Page Not Found"
- [ ] Verify navigation links available to go home

### ✅ Additional Features

#### Navigation
- [ ] All pages have working header navigation
- [ ] About page accessible from header
- [ ] Contact page accessible from header
- [ ] Blog link in header works
- [ ] Logo click goes to home

#### Pages
- [ ] Visit /about - displays About page
- [ ] Visit /contact - displays Contact form with email input
- [ ] Both pages have proper titles

#### Pagination
- [ ] Blog listing shows max 10 posts per page
- [ ] Page 2 has different posts
- [ ] Can navigate through all pages
- [ ] Previous/Next buttons work correctly

#### Dark Mode
- [ ] Click theme toggle
- [ ] Background changes from white to dark
- [ ] Text changes from dark to light
- [ ] Persistence across pages
- [ ] All pages properly styled in dark mode

#### Responsive Design
- [ ] Desktop (1920px): Full layout
- [ ] Tablet (768px): Single column posts
- [ ] Mobile (375px): Mobile-optimized view
- [ ] All text readable
- [ ] All buttons clickable

### 🧪 Developer Testing

#### Check data-testid Attributes
1. Open DevTools (F12)
2. Open Console tab
3. Run this command to find all data-testid elements:
```javascript
document.querySelectorAll('[data-testid]').forEach(el => 
  console.log(el.getAttribute('data-testid'), el.tagName, el.innerText)
);
```

#### Verify Build Output
```bash
docker-compose exec web npm run build
```
- Should complete without errors
- Should generate sitemap.xml
- Should generate rss.xml

#### Check Performance
- Open DevTools → Performance tab
- Reload page
- Check Lighthouse score (should be 90+)

## Common Issues & Fixes

### Application not running
```bash
docker-compose ps
# If not healthy, check logs:
docker-compose logs web
```

### Port 3000 already in use
```bash
# Change port in docker-compose.yml
ports:
  - '3001:3000'  # Use 3001 instead
```

### Sitemap/RSS not generating
```bash
# Rebuild the container
docker-compose down -v
docker-compose up --build
```

### Theme not persisting
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Check browser console for errors

### Posts not appearing
- Ensure .mdx files are in `/posts` directory
- Check file names match blog post slugs
- Rebuild container: `docker-compose up --build`

## Automated Testing Commands

```bash
# Check all pages load
curl http://localhost:3000/ -s | grep -q "post-list"
curl http://localhost:3000/blog -s | grep -q "pagination"
curl http://localhost:3000/about -s | grep -q "About Us"
curl http://localhost:3000/contact -s | grep -q "Contact"

# Check feeds exist
curl http://localhost:3000/sitemap.xml -s | grep -q "sitemap"
curl http://localhost:3000/rss.xml -s | grep -q "channel"

# Check health
curl http://localhost:3000/ -s | grep -q "200"
```

## Final Verification

Once all tests pass:

1. ✅ All 12 core requirements working
2. ✅ 7+ sample blog posts available
3. ✅ All data-testid attributes present
4. ✅ Dark/light theme toggle working
5. ✅ Pagination functioning properly
6. ✅ SEO meta tags on all pages
7. ✅ Sitemap and RSS feeds generated
8. ✅ Docker deployment successful
9. ✅ 404 page shows on invalid routes
10. ✅ Responsive design working

**Application is ready for production!** 🚀
