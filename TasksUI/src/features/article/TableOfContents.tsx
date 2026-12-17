import { useMemo } from "react";
import { Link } from "react-router";
import { cn } from "@/lib/utils";
import type { ArticleHeading } from "./article.types";
import { useActiveHeading } from "./useActiveHeading";

interface TableOfContentsProps {
  headings: ArticleHeading[];
}

const levelIndent = ["pl-0", "pl-4", "pl-8"];

function TableOfContents({ headings }: TableOfContentsProps) {
  const entries = useMemo(
    () => headings.filter((h) => h.depth >= 2 && h.depth <= 4),
    [headings],
  );
  const ids = useMemo(() => entries.map((h) => h.id), [entries]);
  const [activeId, setPinnedId] = useActiveHeading(ids);

  if (entries.length === 0) return null;
  const topDepth = Math.min(...entries.map((h) => h.depth));

  return (
    // text-left overrides the app-wide centring in index.css
    <nav aria-label="Table of contents" className="text-left text-sm">
      <p className="mb-2 font-semibold text-foreground">On this page</p>
      <ul className="space-y-1.5">
        {entries.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li
              key={heading.id}
              className={levelIndent[heading.depth - topDepth]}
            >
              <Link
                to={{ hash: `#${heading.id}` }}
                aria-current={active ? "location" : undefined}
                onClick={() => setPinnedId(heading.id)}
                className={cn(
                  "block leading-snug transition-colors",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {heading.text}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
export default TableOfContents;
