export interface ArticleTable {
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
  callout?: {
    title: string;
    body: string;
  };
  contextualLinks?: {
    label: string;
    href: string;
  }[];
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: 'okx' | 'usdt' | 'acciones' | 'seguridad' | 'principiantes';
  featured?: boolean;
  publishedAt: string;
  verifiedAt: string;
  readingMinutes: number;
  tldr: string[];
  sections: ArticleSection[];
  faq: ArticleFaq[];
  verificationNote: string;
}
