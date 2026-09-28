/**
  Article content tree functions
  Expects folder structure within CONTENT_ROOT directory
  Use order prefix set like 02-
 */

export interface ArticleNode {
  slug: string; // URL path under /articles, e.g. "guides/setup"
  title: string;
  order: number; // from "01-" prefix. Infinity if none
  hasPage: boolean; // false for a folder without a README.md
  children: ArticleNode[];
}

interface ArticleFile {
  path: string; // e.g. "/src/content/articles/02-guides/01-setup.md"
  segments: string[]; // e.g. ["02-guides", "01-setup.md"] (relative to article root)
  markdown: string;
}

// Discovery - Vite runs at build time
const CONTENT_ROOT = "/src/content/articles/";

const files = import.meta.glob<string>("/src/content/articles/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true, // fine while content is small; see note below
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
const normaliseSlug = (s: string) => s.replace(/\/+$/, "");

// e.g.
// "/src/content/articles/02-guides/01-setup.md" -> "guides/setup"
// "/src/content/articles/02-guides/README.md"   -> "guides"
function toSlug(path: string): string {
  return path
    .slice(CONTENT_ROOT.length)
    .replace(/\.md$/, "")
    .split("/")
    .filter((s) => s !== "README")
    .map(stripOrder)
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
      [slug, stripOrder(subfolder)].filter(Boolean).join("/"),
      subfolder,
      depth + 1,
      nestedFiles.filter((file) => file.segments[depth] === subfolder),
    ),
  );

  const articleTitle = folder
    ? convertFolderNameToTitle(stripOrder(folder))
    : "Articles";
  return {
    slug: slug,
    title: readmeFile
      ? getTitle(readmeFile.markdown, articleTitle)
      : articleTitle,
    order: folder ? orderOf(folder) : 0,
    hasPage: readmeFile !== undefined,
    children: [...articles, ...sections].toSorted(bySortOrder),
  };
}

function buildTree(): ArticleNode {
  return buildSection("", "", 0, articleFiles);
}

export const articleTree = buildTree();

// get article markdown for slug
export function getArticle(slug: string): string | undefined {
  return articleFilesBySlug.get(normaliseSlug(slug))?.markdown;
}
