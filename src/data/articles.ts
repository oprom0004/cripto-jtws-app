import { ARTICLES_PART1 } from './articles-part1';
import { ARTICLES_PART2 } from './articles-part2';
import { ARTICLES_PART3 } from './articles-part3';
import { ARTICLES_PART4 } from './articles-part4';
import type { Article } from './types';

export type { Article, ArticleSection, ArticleFaq, ArticleTable } from './types';

export const ARTICLES: Article[] = [...ARTICLES_PART4, ...ARTICLES_PART3, ...ARTICLES_PART1, ...ARTICLES_PART2].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(cat: string): Article[] {
  return ARTICLES.filter((a) => a.category === cat);
}

export function getFeaturedArticles(): Article[] {
  return ARTICLES.filter((a) => a.featured).slice(0, 4);
}
