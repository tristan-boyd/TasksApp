import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { articleTree } from "../features/article/content";
import type { ArticleNode } from "../features/article/article.types";
import { Fragment, type JSX } from "react";

function ArticleDropdownMenu() {
  function buildDropdownMenuItems(articleNode: ArticleNode): JSX.Element {
    if (articleNode.children.length > 0) {
      return (
        <>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>{articleNode.title}</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                {articleNode.children.map((c) => (
                  <Fragment key={c.slug}>{buildDropdownMenuItems(c)}</Fragment>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </>
      );
    }
    if (articleNode.hasPage) {
      return <DropdownMenuItem>{articleNode.title}</DropdownMenuItem>;
    }
    return <></>;
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <Button variant="outline">Articles</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          {articleTree.children.map(buildDropdownMenuItems)}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
export default ArticleDropdownMenu;
