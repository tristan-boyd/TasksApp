import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router";
import { extractHeadings } from "./headings";
import TableOfContents from "./TableOfContents";

afterEach(() => {
  cleanup();
  document.body.innerHTML = ""; // headings placed by hand
});

// The links are router Links, so render on an article's page
function renderToc(markdown: string) {
  render(
    <MemoryRouter initialEntries={["/articles/guide"]}>
      <TableOfContents headings={extractHeadings(markdown)} />
    </MemoryRouter>,
  );
}

describe("TableOfContents", () => {
  it("links each sub-heading to its anchor, on the same page", () => {
    renderToc("## Repo layout\n\n### Using `useQuery`");

    expect(screen.getByRole("link", { name: "Repo layout" })).toHaveAttribute(
      "href",
      "/articles/guide#repo-layout",
    );
    expect(
      screen.getByRole("link", { name: "Using useQuery" }),
    ).toHaveAttribute("href", "/articles/guide#using-usequery");
  });

  it("leaves out the title and headings below h4", () => {
    renderToc("# Title\n\n## Kept\n\n##### Too deep");

    expect(screen.getAllByRole("link").map((a) => a.textContent)).toEqual([
      "Kept",
    ]);
  });

  it("highlights the last heading scrolled past the top of the window", async () => {
    const markdown = "## One\n\n## Two\n\n## Three";
    // jsdom has no layout, so place the headings by hand: One and Two are above the line
    const tops: Record<string, number> = { one: -400, two: 40, three: 600 };
    for (const [id, top] of Object.entries(tops)) {
      const heading = document.createElement("h2");
      heading.id = id;
      heading.getBoundingClientRect = () => ({ top }) as DOMRect;
      document.body.appendChild(heading);
    }

    renderToc(markdown);
    fireEvent.scroll(window);

    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Two" })).toHaveAttribute(
        "aria-current",
        "location",
      ),
    );
    expect(screen.getByRole("link", { name: "One" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(screen.getByRole("link", { name: "Three" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  describe("after clicking a link", () => {
    // All three are above the line, as when the final sections are too short to reach it
    function placeShortFinalSections() {
      for (const [id, top] of Object.entries({
        one: -800,
        two: 20,
        three: 60,
      })) {
        const heading = document.createElement("h2");
        heading.id = id;
        heading.getBoundingClientRect = () => ({ top }) as DOMRect;
        document.body.appendChild(heading);
      }
      renderToc("## One\n\n## Two\n\n## Three");
    }

    const isCurrent = (name: string) =>
      expect(screen.getByRole("link", { name })).toHaveAttribute(
        "aria-current",
        "location",
      );

    it("keeps the clicked heading highlighted through the scroll it causes", async () => {
      placeShortFinalSections();

      fireEvent.click(screen.getByRole("link", { name: "Two" }));
      fireEvent.scroll(window);
      await new Promise(requestAnimationFrame);

      isCurrent("Two");
    });

    it("follows the scroll position again once the reader scrolls", async () => {
      placeShortFinalSections();
      fireEvent.click(screen.getByRole("link", { name: "Two" }));

      fireEvent.wheel(window);

      await waitFor(() => isCurrent("Three"));
    });

    it("ignores keys that don't scroll", async () => {
      placeShortFinalSections();
      fireEvent.click(screen.getByRole("link", { name: "Two" }));

      fireEvent.keyDown(window, { key: "Tab" });
      await new Promise(requestAnimationFrame);

      isCurrent("Two");
    });
  });

  it("highlights nothing above the first heading", async () => {
    const heading = document.createElement("h2");
    heading.id = "one";
    heading.getBoundingClientRect = () => ({ top: 500 }) as DOMRect;
    document.body.appendChild(heading);

    renderToc("## One");
    fireEvent.scroll(window);
    await new Promise(requestAnimationFrame);

    expect(screen.getByRole("link", { name: "One" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("indents each level below the article's top heading level", () => {
    renderToc("### Top\n\n#### Sub");

    const item = (name: string) =>
      screen.getByRole("link", { name }).closest("li");
    expect(item("Top")).toHaveClass("pl-0");
    expect(item("Sub")).toHaveClass("pl-4");
  });

  it("renders nothing when there are no sub-headings", () => {
    renderToc("# Title only");

    expect(
      screen.queryByRole("navigation", { name: "Table of contents" }),
    ).not.toBeInTheDocument();
  });
});
