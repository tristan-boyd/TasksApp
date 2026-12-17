import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router";
import Article from "./Article";

// Mermaid needs a real browser to render, which jsdom doesn't provide
vi.mock("./MermaidDiagram", () => ({
  default: () => <div data-testid="mermaid-diagram" />,
}));

afterEach(cleanup);

// In-page links are router Links, so render on an article's page
function renderArticle(markdown: string) {
  render(
    <MemoryRouter initialEntries={["/articles/guide"]}>
      <Article markdownContent={markdown} />
    </MemoryRouter>,
  );
}

function headingId(markdown: string) {
  renderArticle(markdown);
  return screen.getByRole("heading").id;
}

describe("Article heading links", () => {
  it.each([
    ["## Repo layout", "repo-layout"],
    [
      "### Life of a request - adding a project task",
      "life-of-a-request---adding-a-project-task",
    ],
    ["#### What's next?", "whats-next"],
    ["## Using `useQuery` with *React*", "using-usequery-with-react"],
    ["## snake_case & C# 2.0", "snake_case--c-20"],
  ])("gives %j the GitHub-style id %j", (markdown, expected) => {
    expect(headingId(markdown)).toBe(expected);
  });

  it("links each sub-heading to itself, on the same page", () => {
    renderArticle("## Repo layout");

    expect(screen.getByRole("link", { name: "Repo layout" })).toHaveAttribute(
      "href",
      "/articles/guide#repo-layout",
    );
  });

  it("keeps in-page links in the body on the same page, and leaves other links alone", () => {
    renderArticle("[Setup](#setup) and [Docs](https://example.com/docs)");

    expect(screen.getByRole("link", { name: "Setup" })).toHaveAttribute(
      "href",
      "/articles/guide#setup",
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "href",
      "https://example.com/docs",
    );
  });

  it("gives repeated sub-headings unique ids", () => {
    renderArticle("## Setup\n\n## Setup");

    expect(screen.getAllByRole("heading").map((h) => h.id)).toEqual([
      "setup",
      "setup-1",
    ]);
  });

  it("leaves the article title unlinked", () => {
    renderArticle("# App overview");

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
