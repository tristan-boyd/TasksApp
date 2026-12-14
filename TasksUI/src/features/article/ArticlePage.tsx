import { useEffect } from "react";
import { useLocation, useParams } from "react-router";
import Article from "./Article";
import { getArticle } from "./content";

function ArticlePage() {
  const { "*": articleSlug = "" } = useParams();
  const { hash } = useLocation();

  // The browser's own jump-to-hash runs before the article renders, so redo it once it has
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }
  }, [hash, articleSlug]);

  return (
    <>
      <Article
        markdownContent={getArticle(articleSlug) ?? "article not found"}
      />
    </>
  );
}
export default ArticlePage;
