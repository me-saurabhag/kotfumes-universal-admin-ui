/**
 * Demo application configuration.
 * Keep the same configuration contract and visual defaults as the approved
 * Laravel Admin UI Login V1. Login variants v2-v4 will be added later.
 */
const appConfig = {
  app: {
    name: "Universal Admin UI",
    logo: "",
    favicon: "",
    documentTitle: "Universal Admin UI — Sign In",
  },

  theme: {
    default: "light",
  },

  auth: {
    login: {
      enabled: true,
      variant: "v1",
      action: "",
      method: "POST",
      title: "Sign In",
      welcomeTitle: "Welcome Back",
      welcomeDescription: "Sign in to your account",

      email: {
        name: "emailAddress",
        label: "Email Address",
        placeholder: "Enter Registered Email",
      },

      password: {
        name: "password",
        label: "Password",
        placeholder: "Enter your password",
      },

      submitLabel: "Sign In",
      showForgotPassword: true,
      forgotPasswordUrl: "#forgot-password",
      forgotPasswordLabel: "Forgot Password?",

      showSocialLogin: true,
      dividerLabel: "or",
      socialLogins: [
        {
          provider: "google",
          label: "Sign in with Google",
          url: "",
          enabled: true,
        },
      ],

      showRegisterLink: false,
      registerPrompt: "Don't have an account?",
      registerLabel: "Create Account",
      registerUrl: "#register",

      branding: {
        logoOnDark: "",
        logoOnLight: "",
        logoAlt: "Universal Admin UI",
        headline: "Manage Conversations.",
        headlineAccent: "Delight Customers.",
        description:
          "The all-in-one workspace to connect, engage and grow your business.",
        features: [
          {
            title: "One unified workspace",
            description: "Keep the tools and information you need within reach.",
          },
          {
            title: "Work smarter together",
            description: "Give your team a consistent and organized experience.",
          },
          {
            title: "Insights that matter",
            description: "Make informed decisions with a clear view of your work.",
          },
        ],
        copyright: "© :year All rights reserved.",
      },
    },
  },

  api: {
    baseUrl: "",
    endpoints: {
      login: "/auth/login",
      logout: "/auth/logout",
      currentUser: "/auth/me",
    },
  },
};

export default Object.freeze(appConfig);
