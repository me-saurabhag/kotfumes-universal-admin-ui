/**
 * Host Application authentication configuration.
 *
 * This file belongs to the Demo Admin app, not Framework Core.
 * Choose "cookie" or "token" for the application's backend.
 */
const authConfig = {
  strategy: "cookie",

  cookie: {
    // Use "include" when the API is on another origin and CORS allows credentials.
    // Keep "same-origin" when the API shares this origin.
    credentials: "same-origin",
  },

  token: {
    headerName: "Authorization",
    prefix: "Bearer",
  },
};

export default Object.freeze(authConfig);
