/**
 * Host Application authentication configuration.
 *
 * The backend owns the authentication mechanism. The current News Networks
 * India cross-origin integration uses credentialed requests; adjust this
 * transport setting only after confirming the backend's session contract.
 */
const authConfig = {
  strategy: "backend",
  credentials: "include",
};

export default Object.freeze(authConfig);
