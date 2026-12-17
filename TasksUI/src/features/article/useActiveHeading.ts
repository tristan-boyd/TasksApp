import { useCallback, useEffect, useRef, useState } from "react";

// A section counts as being read once its heading scrolls above this line (px from the top of the window)
export const ACTIVE_HEADING_OFFSET = 96;

// Keys that scroll the page, so pressing one means the reader has taken over from a clicked link
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

// Returns the id of the heading whose section is being read (null above the first heading),
// and pin, which makes a heading active until the reader next scrolls by themselves.
// ids must be in document order, and stable between renders (memoize them).
export function useActiveHeading(
  ids: string[],
): [activeId: string | null, pin: (id: string) => void] {
  const [activeId, setActiveId] = useState<string | null>(null);
  // A clicked heading. The browser can't scroll a short final section up to the line,
  // so without this the highlight would land on the last section instead
  const pinnedId = useRef<string | null>(null);

  const setPinnedId = useCallback((id: string) => {
    pinnedId.current = id;
    setActiveId(id);
  }, []);

  useEffect(() => {
    pinnedId.current = null; // a pin from the previous article doesn't carry over
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const update = () => {
      frame = 0;
      // The scroll a clicked link causes must not override it
      if (pinnedId.current) {
        setActiveId(pinnedId.current);
        return;
      }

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

    // Scrolls the reader starts themselves hand control back to the scroll position.
    // A link click's own pointerdown comes before its click, so it can't unpin what it pins
    const unpin = () => {
      if (!pinnedId.current) return;
      pinnedId.current = null;
      schedule();
    };
    const unpinOnScrollKey = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) unpin();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", unpin, { passive: true });
    window.addEventListener("touchmove", unpin, { passive: true });
    window.addEventListener("pointerdown", unpin);
    window.addEventListener("keydown", unpinOnScrollKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", unpin);
      window.removeEventListener("touchmove", unpin);
      window.removeEventListener("pointerdown", unpin);
      window.removeEventListener("keydown", unpinOnScrollKey);
    };
  }, [ids]);

  return [activeId, setPinnedId];
}
