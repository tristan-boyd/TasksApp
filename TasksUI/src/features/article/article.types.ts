export interface ArticleNode {
  slug: string; // URL path under /articles, e.g. "guides/setup"
  title: string;
  order: number; // from "01-" prefix. Infinity if none
  hasPage: boolean; // false for a folder without a README.md
  children: ArticleNode[];
}

export interface ArticleFile {
  path: string; // e.g. "/src/content/articles/02-guides/01-setup.md"
  segments: string[]; // e.g. ["02-guides", "01-setup.md"] (relative to article root)
  markdown: string;
}
