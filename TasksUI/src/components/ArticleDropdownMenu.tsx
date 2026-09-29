import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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

  function buildDropdownMenuItems(
    articleNode: ArticleNode,
    depth = 0,
  ): JSX.Element {
    return (
      <>
        {articleNode.children.length === 0 && articleNode.hasPage && (
          <>
            <DropdownMenuItem
              render={<NavLink to={`/articles/${articleNode.slug}`} />}
            >
              {articleNode.title}
            </DropdownMenuItem>
          </>
        )}
        {articleNode.children.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>{articleNode.title}</DropdownMenuLabel>
              {articleNode.hasPage && (
                <DropdownMenuItem
                  render={<NavLink to={`/articles/${articleNode.slug}`} />}
                >
                  {articleNode.title}
                </DropdownMenuItem>
              )}
              {articleNode.children.map((c) => (
                <Fragment key={c.slug}>
                  {buildDropdownMenuItems(c, depth + 1)}
                </Fragment>
              ))}
            </DropdownMenuGroup>
          </>
        )}
      </>
    );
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
