import { describe, expect, it } from "vitest";
import { AuthResponseMapper } from "../apps/demo-admin/src/services/auth/auth.mapper.js";

describe("Demo Admin login response mapper", () => {
  it("maps a successful host backend response", () => {
    const result = AuthResponseMapper.mapper.mapLoginResponse({
      httpStatus: 200,
      response: {
        status: "success",
        message: "Welcome",
        data: { redirect_url: "/dashboard", access_token: "sample-token" },
      },
    });

    expect(result).toMatchObject({
      type: "success",
      message: "Welcome",
      redirectUrl: "/dashboard",
      accessToken: "sample-token",
    });
  });

  it("maps an OTP challenge response", () => {
    const result = AuthResponseMapper.mapper.mapLoginResponse({
      httpStatus: 200,
      response: {
        status: "otp_required",
        message: "Code sent",
        data: { challenge_id: "challenge-1", destination: "user@example.com" },
      },
    });

    expect(result).toMatchObject({
      type: "otp",
      message: "Code sent",
      challengeId: "challenge-1",
      destination: "user@example.com",
    });
  });

  it("maps HTTP errors without requiring a backend error schema", () => {
    const result = AuthResponseMapper.mapper.mapLoginResponse({
      httpStatus: 401,
      response: { message: "Invalid credentials" },
    });

    expect(result).toMatchObject({
      type: "error",
      message: "Invalid credentials",
      httpStatus: 401,
    });
  });

  it("does not silently accept an unknown successful response shape", () => {
    const result = AuthResponseMapper.mapper.mapLoginResponse({
      httpStatus: 200,
      response: { unexpected: true },
    });

    expect(result.type).toBe("error");
    expect(result.message).toContain("auth.mapper.js");
  });
});
