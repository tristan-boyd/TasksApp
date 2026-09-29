import { useLocation } from "react-router";
import Article from "./Article";
import { getArticle } from "./content";

function AritclePage() {
  const location = useLocation();
  const aricleSlugFromUrl = location.pathname.slice(10);
  return (
    <>
      <Article
        markdownContent={getArticle(aricleSlugFromUrl) ?? "article not found"}
      />
    </>
  );
}
export default AritclePage;
