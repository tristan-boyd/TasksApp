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
import { NavLink, useMatch } from "react-router";
import { navLinkClass } from "./NavBar";
import { cn } from "cn";
import { ChevronDown } from "lucide-react";

function ArticleDropdownMenu() {
  const isActive = useMatch("/articles/*") !== null;

  function buildDropdownMenuItems(articleNode: ArticleNode): JSX.Element {
    if (articleNode.children.length > 0) {
      return (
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
      );
    }
    if (articleNode.hasPage) {
      return (
        <DropdownMenuItem
          render={<NavLink to={`/articles/${articleNode.slug}`} />}
        >
          {articleNode.title}
        </DropdownMenuItem>
      );
    }
    return <></>;
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className={cn(
                "pr-0 hover:bg-transparent",
                navLinkClass({ isActive }),
              )}
            />
          }
        >
          Articles
          <ChevronDown />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          {articleTree.children.map((c) => (
            <Fragment key={c.slug}>{buildDropdownMenuItems(c)}</Fragment>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
export default ArticleDropdownMenu;
