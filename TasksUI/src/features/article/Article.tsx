import ReactMarkdown, { type Components } from "react-markdown";
import MermaidDiagram from "./MermaidDiagram";

interface ArticleProps {
  markdownContent: string;
}

const articleComponents: Components = {
  h1: ({ node, children, ...props }) => (
    <h1 className="text-3xl font-bold mb-4 mt-6 text-gray-900" {...props}>
      {children}
    </h1>
  ),
  h2: ({ node, children, ...props }) => (
    <h2 className="mt-2 pt-4 border-t border-border" {...props}>
      {children}
    </h2>
  ),
  p: ({ node, children, ...props }) => (
    <p className="text-base leading-relaxed text-gray-400 mb-4" {...props}>
      {children}
    </p>
  ),
  ul: ({ node, children, ...props }) => (
    <ul className="list-disc pl-6 mb-4 text-gray-400 space-y-1" {...props}>
      {children}
    </ul>
  ),
  ol: ({ node, children, ...props }) => (
    <ol className="list-decimal pl-6 mb-4 text-gray-400 space-y-1" {...props}>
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
  pre: ({ node, children, ...props }) => {
    const code = node?.children[0];
    if (
      code?.type === "element" &&
      (code.properties.className as string[] | undefined)?.includes(
        "language-mermaid",
      )
    ) {
      const text = code.children[0];
      console.log("rendering diagram");
      return (
        <MermaidDiagram diagramCode={text?.type === "text" ? text.value : ""} />
      );
    }
    console.log("failed to find diagram");
    return <pre {...props}>{children}</pre>;
  },
  code: ({ node, children, ...props }) => (
    <code
      className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm"
      {...props}
    >
      {children}
    </code>
  ),
};

function Article({ markdownContent }: ArticleProps) {
  return (
    <>
      <article className="max-w-2xl mx-auto p-6 rounded-lg shadow-md my-8 text-left">
        <ReactMarkdown components={articleComponents}>
          {markdownContent}
        </ReactMarkdown>
      </article>
    </>
  );
}
export default Article;
