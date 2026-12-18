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

  it.each([
    ["./ai-use.md", "/articles/ai-use"],
    ["./ai-use.md#key-lessons", "/articles/ai-use#key-lessons"],
    ["./12-Backend/Auth.md", "/articles/backend/auth"],
    ["./13-Infrastructure/README.md", "/articles/infrastructure"],
  ])(
    "turns the GitHub-style article link %j into the app route %j",
    (link, expected) => {
      render(
        <MemoryRouter initialEntries={["/articles/retrospective"]}>
          <Article
            markdownContent={`[Other](${link})`}
            articlePath="/src/content/articles/retrospective.md"
          />
        </MemoryRouter>,
      );

      expect(screen.getByRole("link", { name: "Other" })).toHaveAttribute(
        "href",
        expected,
      );
    },
  );

  it("resolves article links relative to an article in a section folder", () => {
    render(
      <MemoryRouter initialEntries={["/articles/backend"]}>
        <Article
          markdownContent="[Auth](./Auth.md) and [Roadmap](../roadmap.md)"
          articlePath="/src/content/articles/12-Backend/README.md"
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Auth" })).toHaveAttribute(
      "href",
      "/articles/backend/auth",
    );
    expect(screen.getByRole("link", { name: "Roadmap" })).toHaveAttribute(
      "href",
      "/articles/roadmap",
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
