import { expect, vi, describe, beforeEach, afterEach, it } from "vitest";
import { apiFetch, warmUpApi } from "./api-client";

const apiUrl = "http://localhost:5000";

describe("api fetch ", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", apiUrl);
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("on a successful request with 200 return response", async () => {
    const response = "test response";
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(JSON.stringify(response)),
    } as Response);

    const result = await apiFetch("apiPath");

    expect(result).toEqual(response);
  });

  it("on a successful request with 200 and empty body return undefined", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(""),
    } as Response);

    const result = await apiFetch("apiPath");

    expect(result).toBeUndefined();
  });

  it("on a successful request with 204 return undefined", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 204,
      json: () => Promise.resolve("response"),
    } as Response);

    const result = await apiFetch("apiPath");

    expect(result).toBeUndefined();
  });

  it("on a failed response throws an error", async () => {
    const status = 500;
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: status,
    } as Response);

    await expect(apiFetch("apiPath")).rejects.toThrow(
      `Request failed: ${status}`,
    );
  });
});

describe("warmUpApi", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_API_URL", apiUrl);
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("pings the readiness endpoint without caching", () => {
    vi.mocked(fetch).mockResolvedValue({ ok: true, status: 200 } as Response);

    warmUpApi();

    expect(fetch).toHaveBeenCalledWith(`${apiUrl}/Health/ready`, {
      cache: "no-store",
    });
  });

  it("swallows network failures", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("network down"));

    expect(() => warmUpApi()).not.toThrow();
    // Let the rejected promise settle; an unhandled rejection would fail the run.
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
});
