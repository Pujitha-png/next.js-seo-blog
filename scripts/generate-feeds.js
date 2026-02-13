const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const DOMAIN = 'http://localhost:3000';
const postsDirectory = path.join(process.cwd(), 'posts');

function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const files = fs.readdirSync(postsDirectory);
  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const fullPath = path.join(postsDirectory, file);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);
      return {
        slug: file.replace(/\.mdx$/, ''),
        ...data,
      };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return posts;
}

function generateSitemap() {
  const posts = getAllPosts();

  const urls = [
    { loc: `${DOMAIN}`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'daily', priority: 1.0 },
    { loc: `${DOMAIN}/blog`, lastmod: new Date().toISOString().split('T')[0], changefreq: 'daily', priority: 0.9 },
    ...posts.map((post) => ({
      loc: `${DOMAIN}/posts/${post.slug}`,
      lastmod: post.date,
      changefreq: 'weekly',
      priority: 0.8,
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
  console.log('✓ Generated sitemap.xml');
}

function generateRSSFeed() {
  const posts = getAllPosts();

  const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Next.js SEO Blog</title>
    <link>${DOMAIN}</link>
    <description>A high-performance, SEO-optimized blog platform built with Next.js</description>
    <language>en-us</language>
${posts
  .map(
    (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${DOMAIN}/posts/${post.slug}</link>
      <guid>${DOMAIN}/posts/${post.slug}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <author>${post.author}</author>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
${post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`
  )
  .join('\n')}
  </channel>
</rss>`;

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  fs.writeFileSync(path.join(publicDir, 'rss.xml'), feed);
  console.log('✓ Generated rss.xml');
}

function escapeXml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Generate both feeds
generateSitemap();
generateRSSFeed();
