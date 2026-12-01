import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ApiClient,
  ApiResponse,
  ApiResponseBody,
} from "../packages/core/src/api/index.js";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ApiResponse helpers", () => {
  it("normalizes the standard application response body", () => {
    const body = new ApiResponseBody({
      error: false,
      errorCode: 200,
      message: "OK",
      data: { id: 7 },
    });

    expect(body.error).toBe(false);
    expect(body.errorCode).toBe(200);
    expect(body.message).toBe("OK");
    expect(body.data).toEqual({ id: 7 });
  });

  it("exposes success, OTP and error status helpers", () => {
    expect(new ApiResponse(200, { error: false, errorCode: 200 }).isSuccess).toBe(true);
    expect(new ApiResponse(200, { error: false, errorCode: 201 }).isOtp).toBe(true);
    expect(new ApiResponse(401, { error: true, errorCode: 401 }).isUnauthorized).toBe(true);
    expect(new ApiResponse(500, { error: true, errorCode: 500 }).hasError).toBe(true);
  });
});

describe("ApiClient", () => {
  it("sends JSON POST requests and normalizes the response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      error: false,
      errorCode: 200,
      message: "Signed in",
      data: { user: { id: 1 } },
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })));

    const client = new ApiClient({ baseURL: "/api", csrf: { enabled: false } });
    const response = await client.post("/auth/login", { email: "demo@example.com" });

    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch.mock.calls[0][0]).toBe("/api/auth/login");
    expect(fetch.mock.calls[0][1].method).toBe("POST");
    expect(fetch.mock.calls[0][1].body).toBe(JSON.stringify({ email: "demo@example.com" }));
    expect(response.isSuccess).toBe(true);
    expect(response.data.user.id).toBe(1);
  });

  it("adds GET parameters to the URL", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      error: false,
      errorCode: 200,
      message: "OK",
      data: [],
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })));

    const client = new ApiClient({ csrf: { enabled: false } });
    await client.get("/api/users", { page: 2, status: "active" });

    expect(fetch.mock.calls[0][0]).toContain("page=2");
    expect(fetch.mock.calls[0][0]).toContain("status=active");
  });

  it("returns a normalized error when the network request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Network error")));

    const client = new ApiClient({ csrf: { enabled: false } });
    const response = await client.get("/api/health");

    expect(response.hasError).toBe(true);
    expect(response.message).toBe("Unable to connect to server.");
  });
});
