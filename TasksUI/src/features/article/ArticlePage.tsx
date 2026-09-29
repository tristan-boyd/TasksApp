import { useParams } from "react-router";
import Article from "./Article";
import { getArticle } from "./content";

function AritclePage() {
  const { "*": articleSlug = "" } = useParams();
  return (
    <>
      <Article
        markdownContent={getArticle(articleSlug) ?? "article not found"}
      />
    </>
  );
}
export default AritclePage;
