/**
 * Demo application configuration.
 * Brand assets and icon sprite are reused from the approved Laravel Admin UI.
 * Registration and password reset support four independent design variants.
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

    register: {
      enabled: true,
      variant: "v1", // v1, v2, v3, v4
      title: "Create Your Account",
      welcomeTitle: "Create Your Account",
      welcomeDescription: "Sign up to get started.",
      submitLabel: "Create Account",
      loginUrl: "/login",
      loginPrompt: "Already have an account?",
      loginLabel: "Sign In",
      branding: {
        logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
        logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
        logoAlt: "KotBot CRM",
        headline: "Get Started.",
        headlineAccent: "Grow With WhatsApp.",
        description: "Create your account and start connecting, engaging and growing your business on WhatsApp.",
        features: [
          { title: "Centralized Inbox", description: "Manage all your WhatsApp conversations in one place." },
          { title: "Team Collaboration", description: "Assign chats, add internal notes and work together seamlessly." },
          { title: "Powerful Insights", description: "Track performance and improve customer engagement." },
          { title: "Secure & Reliable", description: "Enterprise-grade security to keep your data safe." },
        ],
        copyright: "© :year WhatsApp CRM. All rights reserved.",
      },
      fields: {
        name: { name: "name", label: "Full Name", placeholder: "Enter your full name", required: true },
        email: { name: "email", label: "Email Address", placeholder: "Enter your email", required: true },
        countryCode: {
          name: "countryCode", label: "Country Code", required: true, defaultCountry: "IN",
          options: [
            { code: "91", region: "IN", name: "India" },
            { code: "1", region: "US", name: "United States" },
            { code: "44", region: "GB", name: "United Kingdom" },
          ],
        },
        mobile: { name: "mobileNumber", label: "Mobile Number", placeholder: "Enter mobile number", required: true, maxLength: 15 },
        referral: { enabled: true, name: "refCode", label: "Referral Code (Optional)", placeholder: "Enter referral code", required: false, maxLength: 32 },
      },
      variants: {
        v1: {},
        v2: {
          branding: {
            logoOnDark: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoOnLight: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoAlt: "News Networks India",
            headline: "Build Your Newsroom.",
            headlineAccent: "Tell Every Story.",
            description: "Create your newsroom account to manage editorial teams, stories and publishing workflows.",
            features: [
              { title: "Editorial Workflow", description: "Coordinate stories, drafts and approvals." },
              { title: "Audience Insights", description: "Understand readership and content performance." },
              { title: "Publishing Control", description: "Align contributors and publishing schedules." },
            ],
            copyright: "© :year News Networks India. All rights reserved.",
          },
          welcomeTitle: "Create Newsroom Account",
          welcomeDescription: "Set up your access to the editorial workspace.",
          loginPrompt: "Already part of the newsroom?",
        },
        v3: {
          branding: {
            headline: "Begin With Knowledge.",
            headlineAccent: "Grow With Faith.",
            description: "Create your learning account and continue your journey of beneficial knowledge.",
            features: [
              { title: "Learn with Purpose", description: "Explore structured courses and carefully curated lessons." },
              { title: "Trusted Resources", description: "Access learning material prepared with care and clarity." },
              { title: "Grow Together", description: "Build a consistent learning habit with your community." },
            ],
            copyright: "© :year Islamic Education Portal. All rights reserved.",
            trustNote: "A welcoming space for beneficial knowledge.",
          },
          welcomeTitle: "Create Your Learning Account",
          welcomeDescription: "A new step in your learning journey begins here.",
        },
        v4: {
          branding: {
            headline: "",
            headlineAccent: "",
            description: "",
            features: [],
            copyright: "",
          },
          welcomeTitle: "Create Your Account",
          welcomeDescription: "Enter your details to get started.",
        },
      },
    },

    forgotPassword: {
      enabled: true,
      variant: "v1", // v1, v2, v3, v4
      title: "Reset Your Password",
      description: "Enter your email and choose a new password for your account.",
      welcomeTitle: "Reset Your Password",
      welcomeDescription: "Enter your email and choose a new password for your account.",
      submitLabel: "Update Password",
      loginUrl: "/login",
      loginPrompt: "Remembered your password?",
      loginLabel: "Back to Sign In",
      email: { name: "email", label: "Email Address", placeholder: "Enter your registered email" },
      password: { name: "password", label: "New Password", placeholder: "Enter new password", minLength: 8 },
      passwordConfirmation: { name: "password_confirmation", label: "Re-Type Password", placeholder: "Re-enter new password" },
      branding: {
        logoOnDark: "https://bot.kotfumes.com/assets/app/images/logo/kotbot2.webp",
        logoOnLight: "https://bot.kotfumes.com/assets/app/images/logo/kotbot1.webp",
        logoAlt: "Application Logo",
        headline: "A Fresh Start.",
        headlineAccent: "A Secure Account.",
        description: "Choose a new password to get back to your workspace.",
        features: [
          { title: "Secure Access", description: "Protect your account with a strong password." },
          { title: "Private by Design", description: "Your credentials stay under your control." },
        ],
        copyright: "© :year All rights reserved.",
      },
      variants: {
        v1: {},
        v2: {
          branding: {
            logoOnDark: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoOnLight: "https://newsnetworksindia.com/assets/newsLogo.webp",
            logoAlt: "News Networks India",
            headline: "Back to the Newsroom.",
            headlineAccent: "Securely.",
            description: "Set a new password for your editorial workspace.",
            copyright: "© :year News Networks India. All rights reserved.",
          },
          welcomeTitle: "Reset Newsroom Password",
          welcomeDescription: "Choose a new password for your newsroom account.",
        },
        v3: {
          branding: {
            headline: "Continue Learning.",
            headlineAccent: "With Confidence.",
            description: "Set a new password and continue your learning journey.",
            copyright: "© :year Islamic Education Portal. All rights reserved.",
            trustNote: "Your learning journey is waiting.",
          },
          welcomeTitle: "Reset Your Learning Password",
          welcomeDescription: "Create a new password to continue.",
        },
        v4: {
          branding: { headline: "", headlineAccent: "", description: "", features: [], copyright: "" },
          welcomeTitle: "Choose a New Password",
          welcomeDescription: "Enter your registered email and new password.",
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
