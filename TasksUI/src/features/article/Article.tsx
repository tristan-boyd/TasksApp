import ReactMarkdown, { type Components } from "react-markdown";
//import test from "@/content/articles/test.md?raw";
const articles = import.meta.glob("@/content/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

interface ArticleProps {
  markdownContent?: string;
}

const blogComponents: Components = {
  h1: ({ node, children, ...props }) => (
    <h1 className="text-3xl font-bold mb-4 mt-6 text-gray-900" {...props}>
      {children}
    </h1>
  ),
  p: ({ node, children, ...props }) => (
    <p className="text-base leading-relaxed text-gray-700 mb-4" {...props}>
      {children}
    </p>
  ),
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
      <article className="max-w-2xl mx-auto p-6 rounded-lg shadow-md my-8">
        {/* <ReactMarkdown components={blogComponents}>
          {markdownContent ?? articles.README ?? ""}
        </ReactMarkdown> */}
        {Object.entries(articles).map(([path, markdown]) => (
          <ReactMarkdown components={blogComponents} key={path}>
            {markdown}
          </ReactMarkdown>
        ))}
      </article>
    </>
  );
}
export default Article;
