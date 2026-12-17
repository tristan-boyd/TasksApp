import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { extractHeadings } from "./headings";
import TableOfContents from "./TableOfContents";

afterEach(() => {
  cleanup();
  document.body.innerHTML = ""; // headings placed by hand
});

function renderToc(markdown: string) {
  render(<TableOfContents headings={extractHeadings(markdown)} />);
}

describe("TableOfContents", () => {
  it("links each sub-heading to its anchor", () => {
    renderToc("## Repo layout\n\n### Using `useQuery`");

    expect(screen.getByRole("link", { name: "Repo layout" })).toHaveAttribute(
      "href",
      "#repo-layout",
    );
    expect(
      screen.getByRole("link", { name: "Using useQuery" }),
    ).toHaveAttribute("href", "#using-usequery");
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

  it("renders nothing when there are no sub-headings", () => {
    renderToc("# Title only");

    expect(
      screen.queryByRole("navigation", { name: "Table of contents" }),
    ).not.toBeInTheDocument();
  });
});
