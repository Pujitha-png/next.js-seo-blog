import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const postsDirectory = path.join(process.cwd(), 'posts');

export interface PostFrontMatter {
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  slug?: string;
}

export interface Post extends PostFrontMatter {
  slug: string;
  content: string;
  readingTime: string;
}

export function getAllPostsSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

export function getPostBySlug(slug: string): Post {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(postsDirectory, `${realSlug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`);
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const readTime = readingTime(content);

  return {
    slug: realSlug,
    content,
    readingTime: readTime.text,
    ...(data as PostFrontMatter),
  };
}

export function getAllPosts(): Post[] {
  const slugs = getAllPostsSlugs();
  return slugs
    .map((slug) => getPostBySlug(slug))
    .sort((post1, post2) => new Date(post2.date).getTime() - new Date(post1.date).getTime());
}

export function getRecentPosts(count: number = 5): Post[] {
  return getAllPosts().slice(0, count);
}

export function getPaginatedPosts(page: number = 1, postsPerPage: number = 10) {
  const allPosts = getAllPosts();
  const totalPages = Math.ceil(allPosts.length / postsPerPage);
  const start = (page - 1) * postsPerPage;
  const end = start + postsPerPage;

  return {
    posts: allPosts.slice(start, end),
    totalPages,
    currentPage: page,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}
