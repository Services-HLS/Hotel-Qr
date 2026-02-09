// import type { Config } from "tailwindcss";

// export default {
//   darkMode: ["class"],
//   content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
//   prefix: "",
//   theme: {
//     container: {
//       center: true,
//       padding: "2rem",
//       screens: {
//         "2xl": "1400px",
//       },
//     },
//     extend: {
//       colors: {
//         border: "hsl(var(--border))",
//         input: "hsl(var(--input))",
//         ring: "hsl(var(--ring))",
//         background: "hsl(var(--background))",
//         foreground: "hsl(var(--foreground))",
//         primary: {
//           DEFAULT: "hsl(var(--primary))",
//           foreground: "hsl(var(--primary-foreground))",
//         },
//         secondary: {
//           DEFAULT: "hsl(var(--secondary))",
//           foreground: "hsl(var(--secondary-foreground))",
//         },
//         destructive: {
//           DEFAULT: "hsl(var(--destructive))",
//           foreground: "hsl(var(--destructive-foreground))",
//         },
//         muted: {
//           DEFAULT: "hsl(var(--muted))",
//           foreground: "hsl(var(--muted-foreground))",
//         },
//         accent: {
//           DEFAULT: "hsl(var(--accent))",
//           foreground: "hsl(var(--accent-foreground))",
//         },
//         popover: {
//           DEFAULT: "hsl(var(--popover))",
//           foreground: "hsl(var(--popover-foreground))",
//         },
//         card: {
//           DEFAULT: "hsl(var(--card))",
//           foreground: "hsl(var(--card-foreground))",
//         },
//         sidebar: {
//           DEFAULT: "hsl(var(--sidebar-background))",
//           foreground: "hsl(var(--sidebar-foreground))",
//           primary: "hsl(var(--sidebar-primary))",
//           "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
//           accent: "hsl(var(--sidebar-accent))",
//           "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
//           border: "hsl(var(--sidebar-border))",
//           ring: "hsl(var(--sidebar-ring))",
//         },
//         // Status colors for kitchen display
//         status: {
//           new: "hsl(var(--status-new))",
//           preparing: "hsl(var(--status-preparing))",
//           ready: "hsl(var(--status-ready))",
//           delivered: "hsl(var(--status-delivered))",
//         },
//       },
//       fontFamily: {
//         serif: ["Playfair Display", "Georgia", "serif"],
//         sans: ["Inter", "system-ui", "sans-serif"],
//       },
//       borderRadius: {
//         lg: "var(--radius)",
//         md: "calc(var(--radius) - 2px)",
//         sm: "calc(var(--radius) - 4px)",
//       },
//       keyframes: {
//         "accordion-down": {
//           from: { height: "0" },
//           to: { height: "var(--radix-accordion-content-height)" },
//         },
//         "accordion-up": {
//           from: { height: "var(--radix-accordion-content-height)" },
//           to: { height: "0" },
//         },
//         "fade-in": {
//           "0%": { opacity: "0", transform: "translateY(10px)" },
//           "100%": { opacity: "1", transform: "translateY(0)" },
//         },
//         "slide-up": {
//           "0%": { opacity: "0", transform: "translateY(100%)" },
//           "100%": { opacity: "1", transform: "translateY(0)" },
//         },
//         shimmer: {
//           "100%": { transform: "translateX(100%)" },
//         },
//       },
//       animation: {
//         "accordion-down": "accordion-down 0.2s ease-out",
//         "accordion-up": "accordion-up 0.2s ease-out",
//         "fade-in": "fade-in 0.5s ease-out forwards",
//         "slide-up": "slide-up 0.4s ease-out forwards",
//       },
//       backgroundImage: {
//         "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
//         "gold-gradient": "linear-gradient(135deg, hsl(43 74% 52%) 0%, hsl(38 90% 60%) 100%)",
//       },
//     },
//   },
//   plugins: [require("tailwindcss-animate")],
// } satisfies Config;




import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],

  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],

  prefix: "",

  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },

    extend: {
      /* ---------------------------------
         LIGHT HOTEL THEME COLORS
      ----------------------------------*/
      colors: {
        border: "hsl(214 32% 91%)",
        input: "hsl(214 32% 91%)",
        ring: "hsl(43 90% 55%)",

        background: "hsl(210 40% 98%)",        // page background
        foreground: "hsl(222 47% 11%)",        // main text

        primary: {
          DEFAULT: "hsl(43 90% 55%)",          // gold
          foreground: "hsl(0 0% 100%)",
        },

        secondary: {
          DEFAULT: "hsl(210 40% 96%)",
          foreground: "hsl(222 47% 11%)",
        },

        destructive: {
          DEFAULT: "hsl(0 84% 60%)",
          foreground: "hsl(0 0% 100%)",
        },

        muted: {
          DEFAULT: "hsl(210 40% 96%)",
          foreground: "hsl(215 16% 47%)",
        },

        accent: {
          DEFAULT: "hsl(43 90% 55%)",
          foreground: "hsl(0 0% 100%)",
        },

        popover: {
          DEFAULT: "hsl(0 0% 100%)",
          foreground: "hsl(222 47% 11%)",
        },

        card: {
          DEFAULT: "hsl(0 0% 100%)",
          foreground: "hsl(222 47% 11%)",
        },

        /* ---------------------------------
           SIDEBAR (Admin / Kitchen)
        ----------------------------------*/
        sidebar: {
          DEFAULT: "hsl(210 40% 98%)",
          foreground: "hsl(222 47% 11%)",
          primary: "hsl(43 90% 55%)",
          "primary-foreground": "hsl(0 0% 100%)",
          accent: "hsl(210 40% 96%)",
          "accent-foreground": "hsl(222 47% 11%)",
          border: "hsl(214 32% 91%)",
          ring: "hsl(43 90% 55%)",
        },

        /* ---------------------------------
           KITCHEN ORDER STATUS COLORS
        ----------------------------------*/
        status: {
          new: "hsl(217 91% 60%)",         // blue
          preparing: "hsl(43 90% 55%)",    // gold
          ready: "hsl(142 71% 45%)",       // green
          delivered: "hsl(215 16% 47%)",   // gray
        },
      },

      /* ---------------------------------
         FONTS
      ----------------------------------*/
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },

      /* ---------------------------------
         RADIUS
      ----------------------------------*/
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      /* ---------------------------------
         ANIMATIONS
      ----------------------------------*/
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(100%)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },

      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-up": "slide-up 0.4s ease-out forwards",
      },

      /* ---------------------------------
         BACKGROUND GRADIENTS
      ----------------------------------*/
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-gradient":
          "linear-gradient(135deg, hsl(43 90% 55%) 0%, hsl(38 95% 60%) 100%)",
      },
    },
  },

  plugins: [require("tailwindcss-animate")],
} satisfies Config;
