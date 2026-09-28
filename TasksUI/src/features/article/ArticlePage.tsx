import Article from "./Article";
import { articleTree, getArticle } from "./content";

function AritclePage() {
  console.log(articleTree);

  return (
    <>
      <Article markdownContent={getArticle("test") ?? "article not found"} />
    </>
  );
}
export default AritclePage;
