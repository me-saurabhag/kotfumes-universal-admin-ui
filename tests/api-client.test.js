import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ApiClient,
  ApiClientError,
  ApiResponse,
} from "../packages/core/src/api/index.js";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ApiResponse", () => {
  it("keeps the original backend response without interpreting its fields", () => {
    const body = {
      success: false,
      message: "A backend-specific message",
      errors: { email: ["Invalid email"] },
      customPayload: { code: "EMAIL_INVALID" },
    };
    const response = new ApiResponse(422, body);

    expect(response.httpStatus).toBe(422);
    expect(response.response).toBe(body);
    expect(response.isSuccess).toBe(false);
    expect(response.hasError).toBe(true);
  });

  it("derives status helpers only from the HTTP status", () => {
    expect(new ApiResponse(200, { error: true }).isSuccess).toBe(true);
    expect(new ApiResponse(201, {}).isSuccess).toBe(true);
    expect(new ApiResponse(401, { anything: true }).isUnauthorized).toBe(true);
    expect(new ApiResponse(403, {}).hasError).toBe(true);
    expect(new ApiResponse(500, {}).hasError).toBe(true);
    expect(new ApiResponse(302, {}).hasRedirect).toBe(true);
  });
});

describe("ApiClient", () => {
  it("sends JSON POST requests and returns the original JSON body in the wrapper", async () => {
    const backendBody = {
      error: false,
      errorCode: 200,
      message: "Signed in",
      data: { user: { id: 1 } },
    };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(backendBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })));

    const client = new ApiClient({ baseURL: "/api", csrf: { enabled: false } });
    const result = await client.post("/auth/login", { email: "demo@example.com" });

    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch.mock.calls[0][0]).toBe("/api/auth/login");
    expect(fetch.mock.calls[0][1].method).toBe("POST");
    expect(fetch.mock.calls[0][1].body).toBe(JSON.stringify({ email: "demo@example.com" }));
    expect(result).toEqual({ httpStatus: 200, response: backendBody });
    expect(result.isSuccess).toBe(true);
  });

  it.each([
    [401, { message: "Unauthenticated", reason: "session_expired" }],
    [403, { detail: "Forbidden", policy: "admin-only" }],
    [422, { errors: { email: ["Required"] }, validation: "custom" }],
    [500, { error: "Internal failure", traceId: "abc-123" }],
  ])("returns HTTP %i responses in the same wrapper without changing the body", async (status, body) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    })));

    const client = new ApiClient({ csrf: { enabled: false } });
    const result = await client.get("/api/test");

    expect(result.httpStatus).toBe(status);
    expect(result.response).toEqual(body);
    expect(result.response).not.toHaveProperty("errorCode");
  });

  it("adds GET parameters to the URL", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("[]", {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })));

    const client = new ApiClient({ csrf: { enabled: false } });
    await client.get("/api/users", { page: 2, status: "active" });

    expect(fetch.mock.calls[0][0]).toContain("page=2");
    expect(fetch.mock.calls[0][0]).toContain("status=active");
  });

  it("returns non-JSON response bodies as text", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Service unavailable", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    })));

    const client = new ApiClient({ csrf: { enabled: false } });
    const result = await client.get("/api/status");

    expect(result).toEqual({ httpStatus: 503, response: "Service unavailable" });
  });

  it("returns null for an empty HTTP response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 204 })));

    const client = new ApiClient({ csrf: { enabled: false } });
    const result = await client.get("/api/empty");

    expect(result).toEqual({ httpStatus: 204, response: null });
  });

  it("throws a separate ApiClientError when no HTTP response is received", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Network error")));

    const client = new ApiClient({ csrf: { enabled: false } });
    await expect(client.get("/api/health")).rejects.toMatchObject({
      name: "ApiClientError",
      code: "NETWORK_ERROR",
      httpStatus: 0,
      response: null,
    });
  });
});
