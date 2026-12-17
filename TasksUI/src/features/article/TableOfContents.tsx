import { useMemo } from "react";
import { cn } from "@/lib/utils";
import type { ArticleHeading } from "./article.types";
import { useActiveHeading } from "./useActiveHeading";

interface TableOfContentsProps {
  headings: ArticleHeading[];
}

// Indent sub-headings under their parent section
const depthIndent: Partial<Record<ArticleHeading["depth"], string>> = {
  3: "pl-3",
  4: "pl-6",
};

function TableOfContents({ headings }: TableOfContentsProps) {
  // h1 is the article title, and only h2–h4 get linkable ids in Article
  const entries = useMemo(
    () => headings.filter((h) => h.depth >= 2 && h.depth <= 4),
    [headings],
  );
  const ids = useMemo(() => entries.map((h) => h.id), [entries]);
  const [activeId, setPinnedId] = useActiveHeading(ids);

  if (entries.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="text-sm">
      <p className="mb-2 font-semibold text-foreground">On this page</p>
      <ul className="space-y-1">
        {entries.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id} className={depthIndent[heading.depth]}>
              <a
                href={`#${heading.id}`}
                aria-current={active ? "location" : undefined}
                onClick={() => setPinnedId(heading.id)}
                className={cn(
                  "transition-colors",
                  active
                    ? "font-medium text-emerald-700 dark:text-emerald-400"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
export default TableOfContents;
