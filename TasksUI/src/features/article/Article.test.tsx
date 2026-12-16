import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Article from "./Article";

// Mermaid needs a real browser to render, which jsdom doesn't provide
vi.mock("./MermaidDiagram", () => ({
  default: () => <div data-testid="mermaid-diagram" />,
}));

afterEach(cleanup);

function headingId(markdown: string) {
  render(<Article markdownContent={markdown} />);
  return screen.getByRole("heading").id;
}

describe("Article heading links", () => {
  it.each([
    ["## Repo layout", "repo-layout"],
    ["### Life of a request - adding a project task", "life-of-a-request---adding-a-project-task"],
    ["#### What's next?", "whats-next"],
    ["## Using `useQuery` with *React*", "using-usequery-with-react"],
    ["## snake_case & C# 2.0", "snake_case--c-20"],
  ])("gives %j the GitHub-style id %j", (markdown, expected) => {
    expect(headingId(markdown)).toBe(expected);
  });

  it("links each sub-heading to itself", () => {
    render(<Article markdownContent="## Repo layout" />);

    expect(screen.getByRole("link", { name: "Repo layout" })).toHaveAttribute(
      "href",
      "#repo-layout",
    );
  });

  it("gives repeated sub-headings unique ids", () => {
    render(<Article markdownContent={"## Setup\n\n## Setup"} />);

    expect(screen.getAllByRole("heading").map((h) => h.id)).toEqual([
      "setup",
      "setup-1",
    ]);
  });

  it("leaves the article title unlinked", () => {
    render(<Article markdownContent="# App overview" />);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
