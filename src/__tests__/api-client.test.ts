import { describe, it, expect, vi, beforeEach } from "vitest";
import { get, post, ApiError } from "@/lib/api-client";

const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

beforeEach(() => {
  mockFetch.mockReset();
});

function jsonResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? "OK" : "Error",
    json: () => Promise.resolve(data),
  };
}

describe("api-client", () => {
  describe("get", () => {
    it("fetches data from the correct URL", async () => {
      mockFetch.mockResolvedValueOnce(jsonResponse({ id: "1" }));

      const result = await get("/launches");

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("/launches"),
        expect.objectContaining({ signal: undefined }),
      );
      expect(result).toEqual({ id: "1" });
    });

    it("forwards AbortSignal", async () => {
      const controller = new AbortController();
      mockFetch.mockResolvedValueOnce(jsonResponse({}));

      await get("/launches", controller.signal);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ signal: controller.signal }),
      );
    });

    it("throws ApiError on non-2xx response", async () => {
      mockFetch.mockResolvedValueOnce(jsonResponse(null, 404));

      try {
        await get("/launches/invalid");
        expect.fail("Should have thrown");
      } catch (err) {
        expect(err).toBeInstanceOf(ApiError);
        expect((err as ApiError).status).toBe(404);
      }
    });
  });

  describe("post", () => {
    it("sends POST with JSON body", async () => {
      mockFetch.mockResolvedValueOnce(jsonResponse({ docs: [] }));

      const body = { query: {}, options: { page: 1 } };
      await post("/launches/query", body);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining("/launches/query"),
        expect.objectContaining({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
      );
    });

    it("forwards AbortSignal in POST", async () => {
      const controller = new AbortController();
      mockFetch.mockResolvedValueOnce(jsonResponse({}));

      await post("/launches/query", {}, controller.signal);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ signal: controller.signal }),
      );
    });

    it("throws ApiError with status code on server error", async () => {
      mockFetch.mockResolvedValueOnce(jsonResponse(null, 500));

      try {
        await post("/launches/query", {});
        expect.fail("Should have thrown");
      } catch (err) {
        expect(err).toBeInstanceOf(ApiError);
        expect((err as ApiError).status).toBe(500);
      }
    });

    it("throws ApiError on rate limit", async () => {
      mockFetch.mockResolvedValueOnce(jsonResponse(null, 429));

      try {
        await post("/launches/query", {});
        expect.fail("Should have thrown");
      } catch (err) {
        expect(err).toBeInstanceOf(ApiError);
        expect((err as ApiError).status).toBe(429);
      }
    });
  });
});
