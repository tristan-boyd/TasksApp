import type { ComponentProps } from "react";
import ReactMarkdown, {
  type Components,
  type ExtraProps,
} from "react-markdown";
import { cn } from "@/lib/utils";
import MermaidDiagram from "./MermaidDiagram";

interface ArticleProps {
  markdownContent: string;
}

type HastElement = NonNullable<ExtraProps["node"]>;
type HastNode = HastElement | HastElement["children"][number];

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value;
  if ("children" in node) return node.children.map(textOf).join("");
  return "";
}

// Matches GitHub's heading anchors, so links also work when viewing the .md on GitHub
function headingToSlug(node: HastElement): string {
  return textOf(node)
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

type HeadingTag = "h2" | "h3" | "h4";

function linkedHeading(Tag: HeadingTag, className: string) {
  return function LinkedHeading({
    node,
    children,
    ...props
  }: ComponentProps<HeadingTag> & ExtraProps) {
    const id = node ? headingToSlug(node) : undefined;
    return (
      <Tag {...props} id={id} className={cn("group scroll-mt-4", className)}>
        <a href={`#${id}`} className="text-inherit no-underline">
          {children}
          <span
            aria-hidden="true"
            className="ml-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
          >
            #
          </span>
        </a>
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
  a: ({ node, children, ...props }) => (
    <a
      className="font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
      {...props}
    >
      {children}
    </a>
  ),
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

function Article({ markdownContent }: ArticleProps) {
  return (
    <>
      <article className="max-w-2xl mx-auto p-6 rounded-lg border border-border bg-card shadow-sm my-8 text-left">
        <ReactMarkdown components={articleComponents}>
          {markdownContent}
        </ReactMarkdown>
      </article>
    </>
  );
}
export default Article;
