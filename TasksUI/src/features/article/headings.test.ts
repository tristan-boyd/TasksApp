import { describe, expect, it } from "vitest";
import { extractHeadings } from "./headings";

describe("extractHeadings", () => {
  it("lists every heading with its depth, text and id", () => {
    const markdown =
      "# Title\n\n## Repo layout\n\ntext\n\n### Using `useQuery`";

    expect(extractHeadings(markdown)).toEqual([
      { depth: 1, text: "Title", id: "title" },
      { depth: 2, text: "Repo layout", id: "repo-layout" },
      { depth: 3, text: "Using useQuery", id: "using-usequery" },
    ]);
  });

  it("ignores heading-like lines inside code blocks", () => {
    const markdown = "## Real\n\n```md\n## Not a heading\n```";

    expect(extractHeadings(markdown).map((h) => h.text)).toEqual(["Real"]);
  });

  it("numbers repeats across heading levels", () => {
    const markdown = "## Setup\n\n### Setup";

    expect(extractHeadings(markdown).map((h) => h.id)).toEqual([
      "setup",
      "setup-1",
    ]);
  });
});
