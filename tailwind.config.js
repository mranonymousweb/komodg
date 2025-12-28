import { safelist } from "./app/constants/tw-safelist";
import { colors } from "./app/constants/colors";
import daisyui from "daisyui";
import tailwindTypography from "@tailwindcss/typography";

const sizes =
  Array(27)
    .fill("")
    .reduce((obj, _, i) => ({ ...obj, [i + 6]: `${(i + 6) / 16}rem` }), {}) ||
  [];

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./app/components/**/*.vue",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./layers/**/*.vue",
    "./app/nuxt.config.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  safelist,
  theme: {
    extend: {
      colors: {
        ...colors,
      },
      fontSize: sizes,
      lineHeight: sizes,
      borderRadius: sizes,
      fontFamily: {
        sans: ["var(--base-font-family)", "system-ui", "sans-serif"],
      },
      fontWeight: {
        extrablack: 950,
      },
      zIndex: {
        ...Array(20)
          .fill("")
          .reduce((obj, _, i) => ({ ...obj, [i]: i }), {}),
        100: 100,
      },
      order: {
        ...Array(12)
          .fill("")
          .reduce((obj, _, i) => ({ ...obj, [i]: i }), {}),
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      },
    },
    screens: {
      xxs: "300px",
      xs: "440px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
  },
  plugins: [daisyui, tailwindTypography],
  daisyui: {
    themes: [
      {
        light: {
          ...require("daisyui/src/theming/themes")["light"],
          ...colors,
        },
      },
    ],
    theme: "light",
    darkTheme: "light", // name of one of the included themes for dark mode
    // base: true, // applies background color and foreground color for root element by default
    // styled: true, // include daisyUI colors and design decisions for all components
    // utils: true, // adds responsive and modifier utility classes
    // prefix: "",
    logs: false,
    // themeRoot: ":root",
  },
};
