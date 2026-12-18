import { useMemo } from "react";
import { useParams } from "react-router";
import Article from "./Article";
import { getArticle, getArticlePath } from "./content";
import { extractHeadings } from "./headings";
import TableOfContents from "./TableOfContents";

function ArticlePage() {
  const { "*": articleSlug = "" } = useParams();
  const markdown = getArticle(articleSlug) ?? "article not found";
  // Memoized so the table of contents only re-observes headings when the article changes
  const headings = useMemo(() => extractHeadings(markdown), [markdown]);

  return (
    <div className="flex justify-center gap-8">
      <Article
        markdownContent={markdown}
        articlePath={getArticlePath(articleSlug)}
      />
      <aside className="hidden w-56 shrink-0 lg:block">
        {/* py-8 matches the article's my-8, so both start level; a long list scrolls on its own */}
        <div className="sticky top-0 max-h-screen overflow-y-auto py-8">
          <TableOfContents headings={headings} />
        </div>
      </aside>
    </div>
  );
}
export default ArticlePage;
