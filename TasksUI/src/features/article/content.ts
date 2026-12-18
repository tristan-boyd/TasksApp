/**
  Article content tree functions
  Expects folder structure within CONTENT_ROOT directory
  Naming e.g.: 02-example-folder/03-example-article.md
  First # in the .md becomes article title
  Section titles come from the folder name (order prefix removed)
  README.md becomes the section's first child, titled from its first #
 */

import type { ArticleFile, ArticleHeading, ArticleNode } from "./article.types";
import { extractHeadings } from "./headings";

// Discovery - Vite runs at build time
const CONTENT_ROOT = "/src/content/articles/";

const files = import.meta.glob<string>("/src/content/articles/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

// ---------- helpers ----------
// regex for order prefix e.g. "01-"
const ORDER_PREFIX = /^(\d+)-/;
const stripOrder = (segment: string) => segment.replace(ORDER_PREFIX, "");
const orderOf = (segment: string) =>
  Number(segment.match(ORDER_PREFIX)?.[1] ?? Infinity);
const convertFolderNameToTitle = (s: string) =>
  s.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
const getTitle = (markdown: string, fallback: string) =>
  markdown.match(/^#\s+(.+)$/m)?.[1].trim() ??
  convertFolderNameToTitle(fallback);
// regex to remove trailing "/", needed if getting slug from browser URL
const normaliseSlug = (s: string) => s.replace(/\/+$/, "").toLowerCase();
const toSlugSegment = (segment: string) => stripOrder(segment).toLowerCase();

// e.g.
// "/src/content/articles/02-guides/01-setup.md" -> "guides/setup"
// "/src/content/articles/02-guides/README.md"   -> "guides"
function toSlug(path: string): string {
  return path
    .slice(CONTENT_ROOT.length)
    .replace(/\.md$/, "")
    .split("/")
    .filter((s) => s !== "README")
    .map(toSlugSegment)
    .join("/");
}

const articleFiles: ArticleFile[] = Object.entries(files).map(
  ([path, markdown]) => ({
    path,
    segments: path.slice(CONTENT_ROOT.length).split("/"),
    markdown,
  }),
);

// ---------- Map of articles --------
// use with .get(slug).markdown
const articleFilesBySlug = new Map<string, ArticleFile>(
  articleFiles.map((file) => [toSlug(file.path), file]),
);

// ---------- Tree building ----------
// `depth` is how many folders below CONTENT_ROOT the current section is (root = 0).
const isFileAtDepth = (file: ArticleFile, depth: number) =>
  file.segments.length === depth + 1;
const isReadmeAtDepth = (file: ArticleFile, depth: number) =>
  isFileAtDepth(file, depth) && file.segments[depth] === "README.md";

const bySortOrder = (a: ArticleNode, b: ArticleNode) =>
  a.order - b.order || a.title.localeCompare(b.title);

function toArticleNode(file: ArticleFile, depth: number): ArticleNode {
  const base = file.segments[depth].replace(/\.md$/, "");
  return {
    slug: toSlug(file.path),
    title: getTitle(file.markdown, stripOrder(base)),
    order: orderOf(base),
    hasPage: true,
    children: [],
  };
}

// Builds a section from every file beneath it, recursing into subfolders.
// `folder` is the raw folder name ("02-guides"), or "" for the root.
function buildSection(
  slug: string,
  folder: string,
  depth: number,
  sectionFiles: ArticleFile[],
): ArticleNode {
  const readmeFile = sectionFiles.find((file) => isReadmeAtDepth(file, depth));

  const articles = sectionFiles
    .filter(
      (file) => isFileAtDepth(file, depth) && !isReadmeAtDepth(file, depth),
    )
    .map((file) => toArticleNode(file, depth));

  const nestedFiles = sectionFiles.filter(
    (file) => !isFileAtDepth(file, depth),
  );
  const subfolders = [
    ...new Set(nestedFiles.map((file) => file.segments[depth])),
  ];
  const sections = subfolders.map((subfolder) =>
    buildSection(
      [slug, toSlugSegment(subfolder)].filter(Boolean).join("/"),
      subfolder,
      depth + 1,
      nestedFiles.filter((file) => file.segments[depth] === subfolder),
    ),
  );

  const sectionTitle = folder
    ? convertFolderNameToTitle(stripOrder(folder))
    : "Articles";

  // The README is listed as the section's first child, titled from its # heading.
  const readmeNodes: ArticleNode[] = readmeFile
    ? [
        {
          slug: slug,
          title: getTitle(readmeFile.markdown, sectionTitle),
          order: -Infinity,
          hasPage: true,
          children: [],
        },
      ]
    : [];

  return {
    slug: slug,
    title: sectionTitle,
    order: folder ? orderOf(folder) : 0,
    hasPage: readmeFile !== undefined,
    children: [
      ...readmeNodes,
      ...[...articles, ...sections].toSorted(bySortOrder),
    ],
  };
}

function buildTree(): ArticleNode {
  return buildSection("", "", 0, articleFiles);
}

export const articleTree = buildTree();

export function getArticle(slug: string): string | undefined {
  return articleFilesBySlug.get(normaliseSlug(slug))?.markdown;
}

export function getArticlePath(slug: string): string | undefined {
  return articleFilesBySlug.get(normaliseSlug(slug))?.path;
}

// By default articles link to each other by relative .md path, e.g. "../12-Backend/Auth.md#tokens",
// for use in GitHub. In app this needs to be transformed into the article's route,
// e.g. "/articles/backend/auth#tokens". Returns undefined for any other link.
export function toArticleRoute(
  href: string,
  fromPath: string,
): string | undefined {
  // Skip external (has a scheme), root-relative and in-page links
  if (/^[a-z][a-z\d+.-]*:/i.test(href) || /^[/#]/.test(href)) return undefined;

  const hashIndex = href.indexOf("#");
  const target = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  if (!target.endsWith(".md")) return undefined;

  const resolvedPath = decodeURI(
    new URL(target, `https://articles.invalid${fromPath}`).pathname,
  );
  if (!resolvedPath.startsWith(CONTENT_ROOT)) return undefined;

  return `/articles/${toSlug(resolvedPath)}${hash}`;
}

// Parsed on first request, then cached
const headingsBySlug = new Map<string, ArticleHeading[]>();

export function getArticleHeadings(slug: string): ArticleHeading[] {
  const key = normaliseSlug(slug);
  let headings = headingsBySlug.get(key);
  if (!headings) {
    const markdown = articleFilesBySlug.get(key)?.markdown;
    if (markdown === undefined) return [];
    headings = extractHeadings(markdown);
    headingsBySlug.set(key, headings);
  }
  return headings;
}
