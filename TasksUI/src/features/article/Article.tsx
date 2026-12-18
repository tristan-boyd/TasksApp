import type { ComponentProps } from "react";
import ReactMarkdown, {
  defaultUrlTransform,
  type Components,
  type ExtraProps,
  type UrlTransform,
} from "react-markdown";
import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { toArticleRoute } from "./content";
import { remarkHeadingIds } from "./headings";
import MermaidDiagram from "./MermaidDiagram";

interface ArticleProps {
  markdownContent: string;
  articlePath?: string;
}

// In-page links: use a router Link to a hash, never a plain <a href="#…">.
// The browser's own hash jump adds a history entry the router didn't make, which it keys
// "default" and treats as back/forward, so ScrollRestoration restores the position saved for
// "default" (the first page loaded) and the page jumps away from the heading.
// A Link pushes a fresh entry, so ScrollRestoration scrolls to the hash, and Back works.

type HeadingTag = "h2" | "h3" | "h4";

function linkedHeading(Tag: HeadingTag, className: string) {
  // id is set by remarkHeadingIds
  return function LinkedHeading({
    node,
    id,
    children,
    ...props
  }: ComponentProps<HeadingTag> & ExtraProps) {
    return (
      <Tag {...props} id={id} className={cn("group scroll-mt-4", className)}>
        <Link to={{ hash: `#${id}` }} className="text-inherit no-underline">
          {children}
          <span
            aria-hidden="true"
            className="ml-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
          >
            #
          </span>
        </Link>
      </Tag>
    );
  };
}

const articleComponents: Components = {
  h1: ({ node, children, ...props }) => (
    <h1
      className="text-3xl font-bold tracking-tight mb-4 mt-6 text-foreground"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: linkedHeading(
    "h2",
    "text-2xl font-semibold mt-8 mb-3 pt-6 border-t border-border text-foreground",
  ),
  h3: linkedHeading("h3", "text-xl font-semibold mt-6 mb-2 text-foreground"),
  h4: linkedHeading("h4", "text-lg font-semibold mt-4 mb-2 text-foreground"),
  p: ({ node, children, ...props }) => (
    <p
      className="text-base leading-relaxed text-muted-foreground mb-4"
      {...props}
    >
      {children}
    </p>
  ),
  a: ({ node, children, href, ...props }) => {
    const className =
      "font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300";
    // See the in-page link note above
    if (href?.startsWith("#")) {
      return (
        <Link to={{ hash: href }} className={className} {...props}>
          {children}
        </Link>
      );
    }
    // Links to other articles, already resolved by urlTransform: navigate without a reload
    if (href?.startsWith("/articles/")) {
      return (
        <Link to={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  },
  strong: ({ node, children, ...props }) => (
    <strong className="font-semibold text-foreground" {...props}>
      {children}
    </strong>
  ),
  ul: ({ node, children, ...props }) => (
    <ul
      className="list-disc pl-6 mb-4 text-muted-foreground space-y-1"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ node, children, ...props }) => (
    <ol
      className="list-decimal pl-6 mb-4 text-muted-foreground space-y-1"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ node, children, ...props }) => (
    <li
      className="leading-relaxed [&>ul]:mt-1 [&>ul]:mb-0 [&>ul]:list-[circle] [&>ol]:mt-1 [&>ol]:mb-0 [&>p]:mb-0"
      {...props}
    >
      {children}
    </li>
  ),
  blockquote: ({ node, children, ...props }) => (
    <blockquote
      className="mb-4 border-l-4 border-border pl-4 italic [&>p]:mb-0"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: ({ node, ...props }) => <hr className="my-8 border-border" {...props} />,
  img: ({ node, ...props }) => (
    <img className="my-4 rounded-lg border border-border" {...props} />
  ),
  table: ({ node, children, ...props }) => (
    <div className="mb-4 overflow-x-auto">
      <table className="w-full text-sm text-muted-foreground" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ node, children, ...props }) => (
    <th
      className="border-b border-border px-3 py-2 text-left font-semibold text-foreground"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ node, children, ...props }) => (
    <td className="border-b border-border px-3 py-2" {...props}>
      {children}
    </td>
  ),
  pre: ({ node, children, ...props }) => {
    const code = node?.children[0];
    if (
      code?.type === "element" &&
      (code.properties.className as string[] | undefined)?.includes(
        "language-mermaid",
      )
    ) {
      const text = code.children[0];
      return (
        <MermaidDiagram diagramCode={text?.type === "text" ? text.value : ""} />
      );
    }
    return (
      <pre
        className="mb-4 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed [&>code]:block [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0"
        {...props}
      >
        {children}
      </pre>
    );
  },
  code: ({ node, className, children, ...props }) => (
    <code
      className={cn(
        "inline rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </code>
  ),
};

const remarkPlugins = [remarkHeadingIds];

function Article({ markdownContent, articlePath }: ArticleProps) {
  // Rewrites links to other articles' .md files (the form GitHub follows) to app routes
  const urlTransform: UrlTransform = (url, key) => {
    const route =
      key === "href" && articlePath
        ? toArticleRoute(url, articlePath)
        : undefined;
    return defaultUrlTransform(route ?? url);
  };

  return (
    <>
      <article className="max-w-2xl mx-auto p-6 rounded-lg border border-border bg-card shadow-sm my-8 text-left">
        <ReactMarkdown
          remarkPlugins={remarkPlugins}
          components={articleComponents}
          urlTransform={urlTransform}
        >
          {markdownContent}
        </ReactMarkdown>
      </article>
    </>
  );
}
export default Article;
