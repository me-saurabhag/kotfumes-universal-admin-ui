/**
 * Demo application configuration.
 *
 * Select a login design with auth.login.variant. Only v1 is implemented
 * in the first delivery; v2-v4 are reserved for later iterations.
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
        name: "email",
        label: "Email Address",
        placeholder: "Enter your email address",
      },
      password: {
        name: "password",
        label: "Password",
        placeholder: "Enter your password",
      },
      submitLabel: "Sign In",
      showRememberMe: true,
      rememberMeLabel: "Remember me",
      showForgotPassword: true,
      forgotPasswordUrl: "#forgot-password",
      forgotPasswordLabel: "Forgot Password?",
      showSocialLogin: true,
      socialLogin: {
        provider: "Google",
        label: "Continue with Google",
        url: "",
      },
      showRegisterLink: false,
      registerPrompt: "Don't have an account?",
      registerLabel: "Create Account",
      registerUrl: "#register",
      branding: {
        headline: "Manage Everything.",
        headlineAccent: "In One Place.",
        description:
          "A clear, focused workspace to manage your operations and grow your business.",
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
        copyright: "© {year} Universal Admin UI. All rights reserved.",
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
