import { describe, expect, it } from "vitest";
import { toUniqueHeadingIds } from "./slug";

describe("toUniqueHeadingIds", () => {
  it("numbers repeated headings like GitHub", () => {
    expect(toUniqueHeadingIds(["Setup", "Setup", "Setup-1", "Setup"])).toEqual([
      "setup",
      "setup-1",
      "setup-1-1",
      "setup-2",
    ]);
  });

  it("starts fresh on each call", () => {
    toUniqueHeadingIds(["Article"]);

    expect(toUniqueHeadingIds(["Article"])).toEqual(["article"]);
  });
});
