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

      // Login appearance defaults. Each variant can override these values.
      colors: {
        buttonBackground: "#267657",
        buttonText: "#ffffff",
        text: "#18382c",
      },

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

      // Visual and copy overrides ported from the approved Laravel Admin UI.
      variants: {
        v1: {},

        v2: {
          branding: {
            logoOnDark: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoOnLight: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoAlt: "News Networks India",
            headline: "Every Story.",
            headlineAccent: "One Newsroom.",
            description: "A smarter workspace to publish, manage and grow your digital news platform.",
            features: [
              {
                title: "Editorial Workflow",
                description: "Coordinate stories, drafts and approvals from one workspace.",
                icon: "stroke-file",
              },
              {
                title: "Audience Insights",
                description: "Understand readership and track your content performance.",
                icon: "profit",
              },
              {
                title: "Publishing Control",
                description: "Keep your channels, contributors and publishing schedule aligned.",
                icon: "stroke-calendar",
              },
            ],
            copyright: "© :year News Networks India. All rights reserved.",
          },
          login: {
            title: "Newsroom Admin · Sign In",
            welcomeTitle: "Welcome to the Newsroom",
            welcomeDescription: "Sign in to manage your publication.",
            email: { name: "emailAddress", label: "Work Email", placeholder: "Enter your newsroom email" },
            password: { name: "password", label: "Password", placeholder: "Enter your password" },
            submitLabel: "Access Dashboard",
            forgotPasswordLabel: "Forgot your password?",
            registerUrl: "/register",
            showRegisterLink: true,
            dividerLabel: "or continue with",
            brandPanelLabel: "Newsroom platform",
          },
        },

        v3: {
          branding: {
            logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
            logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
            logoAlt: "Islamic Education Portal",
            headline: "Knowledge for Life.",
            headlineAccent: "Faith for the Journey.",
            description: "A welcoming space to learn, reflect and grow through authentic Islamic education.",
            features: [
              {
                title: "Learn with Purpose",
                description: "Explore structured courses and carefully curated lessons.",
                icon: "stroke-project",
              },
              {
                title: "Trusted Resources",
                description: "Access learning material prepared with care and clarity.",
                icon: "profile-check",
              },
              {
                title: "Grow Together",
                description: "Build a consistent learning habit with your community.",
                icon: "stroke-add-user",
              },
            ],
            copyright: "© :year Islamic Education Portal. All rights reserved.",
          },
          login: {
            title: "Islamic Education Portal · Sign In",
            welcomeTitle: "Assalamu Alaikum",
            welcomeDescription: "Sign in to continue your learning journey.",
            email: { name: "emailAddress", label: "Email Address", placeholder: "Enter your registered email" },
            password: { name: "password", label: "Password", placeholder: "Enter your password" },
            submitLabel: "Continue Learning",
            forgotPasswordLabel: "Forgot password?",
            registerPrompt: "New to the learning portal?",
            registerLabel: "Create an account",
            dividerLabel: "or sign in with",
            brandPanelLabel: "Islamic education",
          },
        },

        v4: {
          // Optional image behind the centered login card. Use a local path or HTTPS URL.
          backgroundImage: "",
          colors: {
            buttonBackground: "#267657",
            buttonText: "#ffffff",
            text: "#18382c",
          },
          branding: {
            logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
            logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
            logoAlt: "Application Logo",
            headline: "",
            headlineAccent: "",
            description: "",
            features: [],
            copyright: "",
          },
          login: {
            title: "Sign In",
            welcomeTitle: "Welcome Back",
            welcomeDescription: "Sign in to your account to continue.",
            showSocialLogin: false,
            showRegisterLink: true,
          },
        },

        // V5 — DreamsCore-inspired split screen with form on the left.
        v5: {
          // V5 visual controls. The branding panel appears on the RIGHT on desktop.
          colors: {
            buttonBackground: "#17866c",
            buttonText: "#ffffff",
            buttonHoverBackground: "#116b57",
            text: "#263a35",
            inputBackground: "#ffffff",
            inputText: "#263a35",
            inputBorder: "#dce3df",
            inputFocusBorder: "#17866c",
            labelText: "#697771",
            linkText: "#147b63",
            rightPanelBackground: "#075b49",
            rightPanelText: "#edf8f4",
            rightPanelMutedText: "#b8d6ce",
          },
          branding: {
            logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
            logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
            logoAlt: "Application Logo",
            headline: "Everything you need to run the business.",
            headlineAccent: "",
            description: "Finance, operations, and analytics unified in one workspace.",
            features: [
              { title: "Real-time financial & operational insights", description: "", icon: "profile-check" },
              { title: "Role-based access across every team", description: "", icon: "profile-check" },
              { title: "Bank-grade security, SOC 2 Type II certified", description: "", icon: "profile-check" },
            ],
            testimonial: "Switching to this workspace cut our month-end close from 9 days to 3. It just works.",
            testimonialAuthor: "Marcus Lee",
            testimonialRole: "VP Finance, Northwind Corp",
            trustedText: "Trusted by 12,000+ teams worldwide",
            trustedInitials: ["ML", "AR", "SK"],
            copyright: "",
          },
          login: {
            title: "Sign In",
            welcomeTitle: "Welcome back",
            welcomeDescription: "Sign in to continue to your workspace",
            email: { name: "emailAddress", label: "Email Address", placeholder: "you@company.com" },
            password: { name: "password", label: "Password", placeholder: "Enter your password" },
            submitLabel: "Sign In",
            showForgotPassword: true,
            forgotPasswordLabel: "Forgot password?",
            showSocialLogin: true,
            dividerLabel: "or sign in with email",
            socialLogins: [
              { provider: "google", label: "Google", url: "", enabled: true },
              { provider: "github", label: "GitHub", url: "", enabled: true },
            ],
            showRegisterLink: true,
            registerPrompt: "Don't have an account?",
            registerLabel: "Create one",
            registerUrl: "/register",
            keepSignedIn: true,
          },
        },
      },
    },
  },

  api: {
    baseUrl: "https://newsnetworksindia.com",
    endpoints: {
      login: "/login",
      logout: "/logout",
      currentUser: "/auth/me",
    },
  },
};

export default Object.freeze(appConfig);
