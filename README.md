# Next.js SEO Blog Platform

A high-performance, SEO-optimized blog platform built with Next.js, featuring Static Site Generation (SSG), MDX support, unique glassmorphism UI, and modern web development best practices.

## 🚀 Features

- **Static Site Generation (SSG)**: All pages are pre-rendered at build time for maximum performance
- **MDX Support**: Write blog posts using Markdown with JSX components
- **SEO Optimization**: Built-in meta tags, Open Graph support, and XML sitemap generation
- **Image Optimization**: Automatic image optimization using Next.js Image component
- **RSS Feed**: Automatically generated RSS feed for subscribers
- **Dark Mode**: Built-in theme toggle with custom SVG icons
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Docker Support**: Fully containerized with Docker and Docker Compose
- **TypeScript**: Full TypeScript support for type-safe development
- **Modern UI**: Glassmorphism design with neon magenta→teal palette and animated card effects
- **Web Fonts**: Google Fonts (Clash Display, Merriweather) for attractive typography

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Docker and Docker Compose (optional, for containerized deployment)

## 🛠️ Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Pujitha-png/next.js-seo-blog.git
   cd nextjs-seo-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Setup

```bash
docker-compose up --build -d
```
Application will be available at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
nextjs-seo-blog/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles & theme variables
│   ├── blog/page.tsx           # Blog listing with pagination
│   ├── posts/[slug]/page.tsx   # Dynamic blog post pages
│   └── not-found.tsx           # Custom 404 page
├── components/
│   ├── Header.tsx              # Navigation with theme toggle
│   ├── Footer.tsx              # Footer
│   ├── PostCard.tsx            # Blog post card
│   ├── MDXContent.tsx          # MDX renderer
│   └── ThemeProvider.tsx       # Theme context
├── lib/
│   └── posts.ts                # Post fetching logic
├── posts/                      # Blog post files (.mdx)
├── scripts/
│   └── generate-feeds.js       # Sitemap & RSS generation
├── Dockerfile & docker-compose.yml
└── Configuration files (tsconfig, next.config, tailwind.config, etc.)
```

## 📝 Blog Post Format

Create `.mdx` files in the `posts/` directory:

```markdown
---
title: 'Your Post Title'
date: '2024-01-15'
author: 'Author Name'
tags: ['tag1', 'tag2']
excerpt: 'Brief description'
---

# Your Blog Post

Write your content using **Markdown** syntax and JSX components.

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
npm start
```

### Docker
```bash
docker-compose up --build -d
docker-compose down
```

## 🌐 Key Pages

- **Homepage** (`/`): Recent blog posts
- **Blog Listing** (`/blog`): All posts with pagination
- **Blog Post** (`/posts/[slug]`): Individual post pages
- **404 Page**: Custom not found page

## 📦 Core Dependencies

- **Next.js 14**: React framework with SSG
- **React 18**: UI library
- **next-mdx-remote**: MDX rendering
- **gray-matter**: YAML frontmatter parsing
- **reading-time**: Reading time estimation
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type safety
