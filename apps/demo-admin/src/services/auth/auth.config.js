/**
 * Host Application authentication configuration.
 *
 * This file belongs to the Demo Admin app, not Framework Core.
 * Choose "cookie" or "token" for the application's backend.
 */
const authConfig = {
  strategy: "cookie",

  cookie: {
    // The Demo Admin runs on a different origin from the News Networks API.
    // The backend must allow credentialed CORS requests from the Demo Admin origin.
    credentials: "include",
  },

  token: {
    headerName: "Authorization",
    prefix: "Bearer",
  },
};

export default Object.freeze(authConfig);
