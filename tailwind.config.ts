import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0",
      sm: "3px",
      DEFAULT: "4px",
      md: "5px",
      lg: "6px",
      xl: "6px",
      "2xl": "8px",
      "3xl": "8px",
      full: "9999px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
      colors: {
        // Site palette
        bg: token("bg"),
        surface: token("surface"),
        fg: {
          DEFAULT: token("fg"),
          2: token("fg-2"),
          3: token("fg-3"),
        },
        line: token("line"),
        ink: token("ink"),
        tint: token("tint"),
        pop: {
          DEFAULT: token("pop"),
          pink: token("pop-pink"),
          blue: token("pop-blue"),
          green: token("pop-green"),
          orange: token("pop-orange"),
        },
        glass: token("glass"),

        // shadcn/ui palette
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
      boxShadow: {
        "nb-sm": "2px 2px 0 0 rgb(var(--ink))",
        nb: "4px 4px 0 0 rgb(var(--ink))",
        "nb-lg": "6px 6px 0 0 rgb(var(--ink))",
      },
      keyframes: {
        "eq-bar": {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        glow: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)", opacity: "0.7" },
          "50%": { transform: "translate(-40px, 30px) scale(1.15)", opacity: "1" },
        },
        "scroll-cue": {
          "0%": { transform: "translateY(-100%)" },
          "60%, 100%": { transform: "translateY(200%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "eq-bar": "eq-bar 1s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      typography: () => ({
        site: {
          css: {
            "--tw-prose-body": "rgb(var(--fg) / 0.9)",
            "--tw-prose-headings": "rgb(var(--fg))",
            "--tw-prose-lead": "rgb(var(--fg-2))",
            "--tw-prose-links": "rgb(var(--fg))",
            "--tw-prose-bold": "rgb(var(--fg))",
            "--tw-prose-counters": "rgb(var(--fg))",
            "--tw-prose-bullets": "rgb(var(--fg))",
            "--tw-prose-hr": "rgb(var(--ink))",
            "--tw-prose-quotes": "rgb(var(--fg))",
            "--tw-prose-quote-borders": "rgb(var(--ink))",
            "--tw-prose-captions": "rgb(var(--fg-3))",
            "--tw-prose-code": "rgb(var(--fg))",
            "--tw-prose-pre-code": "#f0ece2",
            "--tw-prose-pre-bg": "#161616",
            "--tw-prose-th-borders": "rgb(var(--ink))",
            "--tw-prose-td-borders": "rgb(var(--ink) / 0.4)",
          },
        },
      }),
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
export default config;
