import type { Heading, Nodes, Root } from "mdast";
import { fromMarkdown } from "mdast-util-from-markdown";
import { toString } from "mdast-util-to-string";
import type { ArticleHeading } from "./article.types";
import { toUniqueHeadingIds } from "./slug";

// Every heading in the tree, in document order, paired with its unique id.
// Shared by the table of contents and the rendered page, so their ids always match.
function identifyHeadings(tree: Root) {
  const headings: Heading[] = [];
  const collect = (node: Nodes) => {
    if (node.type === "heading") headings.push(node);
    else if ("children" in node) node.children.forEach(collect);
  };
  collect(tree);

  // image alt text is excluded, to match the rendered heading's text
  const texts = headings.map((heading) =>
    toString(heading, { includeImageAlt: false }),
  );
  const ids = toUniqueHeadingIds(texts);
  return headings.map((heading, i) => ({ heading, text: texts[i], id: ids[i] }));
}

// Parsed rather than regex-ed, so ## lines inside code blocks are ignored
export function extractHeadings(markdown: string): ArticleHeading[] {
  return identifyHeadings(fromMarkdown(markdown)).map(
    ({ heading, text, id }) => ({ depth: heading.depth, text, id }),
  );
}

// Remark plugin for react-markdown: sets each heading's id attribute
export function remarkHeadingIds() {
  return (tree: Root) => {
    for (const { heading, id } of identifyHeadings(tree)) {
      heading.data = {
        ...heading.data,
        hProperties: { ...heading.data?.hProperties, id },
      };
    }
  };
}
