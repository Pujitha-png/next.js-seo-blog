# Next.js SEO Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js, featuring Static Site Generation (SSG), MDX support, and modern web development best practices.

## 🚀 Features

- **Static Site Generation (SSG)**: All pages are pre-rendered at build time for maximum performance
- **MDX Support**: Write blog posts using Markdown with JSX components
- **SEO Optimization**: Built-in meta tags, Open Graph support, and XML sitemap generation
- **Image Optimization**: Automatic image optimization using Next.js Image component
- **RSS Feed**: Automatically generated RSS feed for subscribers
- **Pagination**: Smart pagination for blog listing with support for multiple pages
- **Dark Mode**: Built-in theme toggle for light and dark modes
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Docker Support**: Fully containerized with Docker and Docker Compose
- **TypeScript**: Full TypeScript support for type-safe development

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Docker and Docker Compose (for containerized deployment)

## 🛠️ Installation

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextjs-seo-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Setup

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build -d
   ```

   The application will be available at [http://localhost:3000](http://localhost:3000)

2. **Check service health**
   ```bash
   docker-compose ps
   ```

3. **Stop the service**
   ```bash
   docker-compose down
   ```

## 📁 Project Structure

```
nextjs-seo-blog/
├── app/                           # Next.js App Router pages
│   ├── layout.tsx                # Root layout component
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles
│   ├── blog/
│   │   └── page.tsx             # Blog listing page with pagination
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx         # Dynamic blog post page
│   └── not-found.tsx            # Custom 404 page
├── components/                    # Reusable React components
│   ├── Header.tsx               # Navigation header with theme toggle
│   ├── Footer.tsx               # Footer component
│   ├── PostCard.tsx             # Blog post card component
│   ├── MDXContent.tsx           # MDX content renderer
│   └── ThemeProvider.tsx        # Theme context provider
├── lib/                          # Utility functions
│   └── posts.ts                 # Post fetching and processing logic
├── posts/                        # Blog post content
│   ├── getting-started-with-nextjs.mdx
│   ├── ssg-vs-ssr.mdx
│   ├── tailwind-css-guide.mdx
│   ├── image-optimization.mdx
│   └── seo-meta-tags.mdx
├── public/                       # Static assets
│   ├── sitemap.xml              # Auto-generated sitemap
│   └── rss.xml                  # Auto-generated RSS feed
├── scripts/                      # Build scripts
│   └── generate-feeds.js        # Sitemap and RSS generation script
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── .eslintrc.json               # ESLint configuration
├── Dockerfile                   # Docker container image
├── docker-compose.yml           # Docker Compose configuration
├── .env.example                 # Environment variables template
└── README.md                    # This file
```

## 📝 Blog Post Format

Create MDX files in the `posts/` directory with the following format:

```markdown
---
title: 'Post Title'
date: '2024-01-15'
author: 'Author Name'
tags: ['tag1', 'tag2']
excerpt: 'Brief description of the post'
---

# Your Blog Post

Your content here. You can use:
- **Markdown syntax**
- `Code blocks`
- Headers (h1-h6)
- Lists and more

## Code Example

\`\`\`javascript
console.log('Hello World!');
\`\`\`
```

## 🚀 Build & Deployment

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

This command:
1. Builds the Next.js application
2. Generates the sitemap.xml in the public folder
3. Generates the rss.xml feed

### Start Production Server

```bash
npm start
```

### Docker Build

```bash
docker-compose up --build
```

## 🌐 Key Pages

- **Homepage** (`/`): Displays recent blog posts
- **Blog Listing** (`/blog`): All posts with pagination (10 posts per page)
- **Blog Post** (`/posts/[slug]`): Individual post pages with full content
- **404 Page** (any non-existent route): Custom not found page

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    },
  },
}
```

### Site Metadata

Update the site metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Blog Title',
  description: 'Your blog description',
  // Add more metadata as needed
};
```

## 📊 SEO Features

### Meta Tags

- Title tags on all pages
- Meta descriptions
- Open Graph tags for social sharing
- Twitter card tags
- Canonical URLs

### Sitemap

- Auto-generated at build time
- Located at `/sitemap.xml`
- Includes all posts and main pages
- Includes changefreq and priority

### RSS Feed

- Auto-generated at build time
- Located at `/rss.xml`
- Includes all blog posts
- Compatible with RSS readers

## 🧪 Testing Data-testid Attributes

All interactive elements and key display components include `data-testid` attributes for testing:

- `post-list`: Container for post listings
- `post-card-<slug>`: Individual post cards
- `read-more-<slug>`: Read more links
- `blog-post`: Blog post container
- `post-title`: Post title (h1)
- `post-content`: Post content container
- `reading-time`: Reading time indicator
- `code-block`: Code blocks
- `optimized-image`: Images
- `theme-toggle`: Theme toggle button
- `not-found-message`: 404 page message
- `pagination`: Pagination container
- `pagination-next`: Next page button
- `pagination-prev`: Previous page button
- `pagination-page-<number>`: Page number links

## 🔧 Environment Variables

See `.env.example` for all available environment variables:

```
NODE_ENV=production
PORT=3000
BASE_URL=http://localhost:3000
```

## 📦 Dependencies

### Core Dependencies

- **Next.js 14**: React framework with SSG support
- **React 18**: UI library
- **next-mdx-remote**: MDX rendering
- **gray-matter**: YAML frontmatter parsing
- **reading-time**: Reading time estimation
- **next-seo**: SEO meta tag management

### Development Dependencies

- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: Browser vendor prefixes
- **ESLint**: Code linting

## 🎯 Architectural Choices

### Why App Router?

The App Router provides:
- Better organization with nested routing
- Improved performance with server components
- Built-in support for layouts
- Better TypeScript integration

### Why Static Site Generation?

- **Performance**: Pages are pre-rendered and served as static HTML
- **SEO**: Content is immediately available to search engines
- **Scalability**: Can handle massive traffic with minimal server resources
- **Reliability**: No dynamic computation at request time

### Why MDX?

- **Flexibility**: Write both Markdown and JSX
- **Components**: Embed React components in blog posts
- **Modern**: Perfect for technical blogs
- **Ecosystem**: Large community and plugin support

## 🚢 Docker Architecture

The Docker setup includes:

- **Multi-stage build**: Optimized for production
- **Alpine Linux**: Minimal base image for smaller container size
- **Health checks**: Automatic service health monitoring
- **Port mapping**: Application accessible on port 3000

## 📚 Best Practices Implemented

1. **Code Organization**: Logical separation of concerns
2. **TypeScript**: Full type safety throughout the application
3. **Component Design**: Reusable, composable components
4. **Performance**: Image optimization and static generation
5. **Accessibility**: Semantic HTML and ARIA attributes
6. **SEO**: Comprehensive meta tags and structured data
7. **Error Handling**: Custom error pages and fallbacks
8. **Environment Configuration**: Separate configuration files

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- -p 3001
```

### Docker Build Issues

Clean up and rebuild:

```bash
docker-compose down -v
docker-compose up --build
```

### Module Not Found Errors

Reinstall dependencies:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Posts Not Appearing

Ensure:
1. MDX files are in the `posts/` directory
2. Files have `.mdx` extension
3. Frontmatter is valid YAML
4. Rebuild the project with `npm run build`

## 📞 Support

For issues and questions, please refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com/)
