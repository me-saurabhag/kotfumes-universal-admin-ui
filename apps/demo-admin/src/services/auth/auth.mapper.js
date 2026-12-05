/**
 * Demo Host Application response mapper.
 *
 * IMPORTANT:
 * This is an example of one application's backend response format.
 * Change this file when connecting a backend with a different response schema.
 * Framework Core never imports or knows about this mapper.
 *
 * Example success body:
 * {
 *   "status": "success",
 *   "message": "Login successful",
 *   "data": { "redirect_url": "/dashboard", "access_token": "..." }
 * }
 *
 * Example OTP body:
 * {
 *   "status": "otp_required",
 *   "message": "Verification code sent",
 *   "data": { "challenge_id": "abc", "destination": "user@example.com" }
 * }
 */
export class AuthResponseMapper {
  static mapLoginResponse(apiResponse) {
  const body = apiResponse?.response;

  if (apiResponse?.httpStatus < 200 || apiResponse?.httpStatus >= 300) {
    return {
      type: "error",
      message: body?.message ?? (
        apiResponse?.httpStatus === 401
          ? "Email or password is incorrect."
          : "Unable to sign in. Please try again."
      ),
      httpStatus: apiResponse?.httpStatus ?? 0,
    };
  }

  if (body?.status === "otp_required") {
    return {
      type: "otp",
      message: body.message ?? "Verification is required.",
      challengeId: body.data?.challenge_id ?? null,
      destination: body.data?.destination ?? null,
    };
  }

  if (body?.status === "success") {
    return {
      type: "success",
      message: body.message ?? "Login successful.",
      redirectUrl: body.data?.redirect_url ?? null,
      accessToken: body.data?.access_token ?? null,
      user: body.data?.user ?? null,
    };
  }

  return {
    type: "error",
    message: body?.message ?? "The login response was not recognized. Check auth.mapper.js.",
    httpStatus: apiResponse?.httpStatus ?? 0,
  };
  }
}
