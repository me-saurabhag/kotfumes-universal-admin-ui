/**
 * Demo application configuration.
 * Brand assets and icon sprite are reused from the approved Laravel Admin UI.
 * Login variants v2-v4 remain reserved for later iterations.
 */
const appConfig = {
  app: {
    name: "Universal Admin UI",
    logo: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
    favicon: "https://bot.kotfumes.com/assets/app/images/chatbot.webp",
    documentTitle: "Sign In",
  },

  assets: {
    iconSprite: "/assets/svg/icons.svg",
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
      forgotPasswordUrl: "/forgot-password",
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
      registerUrl: "/register",
      branding: {
        logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
        logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
        logoAlt: "Application Logo",
        headline: "Manage Conversations.",
        headlineAccent: "Delight Customers.",
        description:
          "The all-in-one WhatsApp CRM to connect, engage and grow your business.",
        features: [
          {
            title: "Centralized Inbox",
            description: "Manage all your WhatsApp conversations in one place.",
            icon: "stroke-chat",
          },
          {
            title: "Team Collaboration",
            description: "Assign chats, add internal notes and work together seamlessly.",
            icon: "stroke-add-user",
          },
          {
            title: "Powerful Insights",
            description: "Track performance and get insights to improve customer engagement.",
            icon: "profit",
          },
          {
            title: "Secure & Reliable",
            description: "Enterprise-grade security and compliance.",
            icon: "profile-check",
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
