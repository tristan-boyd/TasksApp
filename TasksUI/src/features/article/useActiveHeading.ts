import { useEffect, useState } from "react";

// A section counts as being read once its heading scrolls above this line (px from the top of the window)
export const ACTIVE_HEADING_OFFSET = 96;

// The id of the heading whose section is being read, or null above the first heading.
// ids must be in document order, and stable between renders (memoize them).
export function useActiveHeading(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const update = () => {
      frame = 0;
      // If scrolled to bottom of document set last section element as active
      const { scrollHeight } = document.documentElement;
      const scrollable = scrollHeight > window.innerHeight;
      const atBottom = window.innerHeight + window.scrollY >= scrollHeight - 1;
      if (scrollable && atBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top > ACTIVE_HEADING_OFFSET) break;
        current = el.id;
      }
      setActiveId(current);
    };

    // Restrict to one update per frame
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);

  return activeId;
}
