import commonjs from "vite-plugin-commonjs";
import removeConsole from "vite-plugin-remove-console";
import { version } from "./package.json";
import Constants from "./app/constants/global-constants";
import fs from "fs";
import path from "path";

export default defineNuxtConfig({
  ssr: Constants.SSR,

  experimental: {
    // inlineSSRStyles: false,
    defaults: {
      nuxtLink: {
        prefetchOn: "interaction",
      },
    },
  },

  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },

  build: {
    transpile: [
      "vue-toastification",
      // "@unhead/schema-org/vue",
    ],
  },

  runtimeConfig: {
    public: {
      VERSION: version,
      baseUrlFa: "",
      baseUrlEn: "",
      reverbAppKey: "",
      reverbAppId: "",
      reverbAppSecret: "",
      reverbPort: "",
      reverbHost: "",
      reverbScheme: "",
      chatMode: "",
    },
  },

  hooks: {
    "nitro:build:before"(nitro) {
      if (process.env.NODE_ENV !== "production") return;

      const v = version || new Date().toISOString();

      const versionFilePath = path.join(
        nitro.options.rootDir,
        "public",
        "version.txt",
      );

      fs.writeFileSync(versionFilePath, v);
      console.log("✅ version.txt created with content:", v);
    },
  },

  ignore: [...(process.env.NODE_ENV == "production" ? ["/**/*.dev.vue"] : [])],

  plugins: [],

  modules: [
    "@nuxt/eslint",
    // "@nuxtjs/i18n",
    "@pinia/nuxt",
    "nuxt-delay-hydration",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxtjs/seo",
    "@nuxt/fonts",
  ],

  // it makes heap memory leak
  delayHydration: {
    mode: "mount",
  },

  ogImage: {
    enabled: false,
  },

  seo: {
    canonicalQueryWhitelist: [],
  },

  pinia: {
    storesDirs: ["./app/stores/**", "./layers/**/stores/**"],
  },

  css: [
    "./app/assets/css/tailwind.css",
    "./app/assets/css/variables.scss",
    "./app/assets/css/transitions.scss",
    "./app/assets/css/global.scss",
    "./app/assets/css/style.css",
    "./app/assets/css/gicons.css",
    "vue-toastification/dist/index.css",
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  app: {
    // baseURL: '/',
    // buildAssetsDir: '/_nuxt/',
    head: {
      titleTemplate: "%s",
      title: process.env.NUXT_SITE_NAME,
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          hid: "description",
          name: "description",
          content: "",
        },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      htmlAttrs: {
        dir: "rtl",
        lang: "fa",
      },
    },
  },

  image: {
    provider: "none",
    // provider: Constants.SSR ? "ipx" : "none",
    // domains: ["api.vianasystem.com"],
  },

  icon: {
    provider: "server",
    componentName: "NuxtIcon",
    // serverBundle: {
    //   collections: ["uil", "mdi"],
    // },
    customCollections: [
      {
        prefix: "base",
        dir: "./public/icons",
      },
    ],
    clientBundle: {
      scan: {
        globInclude: ["components/**/*.vue", "pages/**/*.vue"],
        globExclude: ["node_modules", "dist"],
      },
    },
  },

  robots: {
    robotsTxt: true,
    allow: ["/"],
    disallow: [
      "/admin/**/*",
      "/panel/**/*",
      "/login",
      "/register",
      "/forgot",
      "/chat*",
      "/auth/google",
      "/clean",
      "/payment/*",
      "/node_modules/**/*",
      "/.well-known/**/*",
      "/projects?*",
      "/api/*",
    ],
    sitemap: ["/sitemap.xml"],
  },

  sitemap: {
    enabled: process.env.NODE_ENV !== "development",
    exclude: ["/admin/**", "/panel/**", "/chat*", "tmp.dev", "/**/*.dev"],
    sitemaps: true,
    cacheMaxAgeSeconds: 12 * 60 * 60,
    autoLastmod: true,
    defaults: {
      changefreq: "weekly",
      priority: 0.98,
    },
    sources: ["/api/__sitemap__/urls"],
  },

  // i18n: {
  //   vueI18n: "./i18n.config.js", // if you are using custom path, default
  // },

  components: {
    global: true,
    dirs: ["~/components"],
  },

  vite: {
    esbuild: {
      legalComments: "none",
      drop: ["console", "debugger"],
    },
    build: {
      cssCodeSplit: true,
      cssMinify: true,
      sourcemap: false,
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: [
            "console.log",
            "console.info",
            "console.debug",
            "console.trace",
          ],
        },
        output: {
          comments: false,
        },
      },
    },
    resolve: {
      mainFields: ["browser", "module", "main", "jsnext:main", "jsnext"],
    },
    plugins: [commonjs(), removeConsole()],
    optimizeDeps: {
      include: [
        "@unhead/schema-org/vue",
        "swiper/vue",
        "swiper/modules",
        "lodash",
        "lodash-es",
        "@vueuse/core",
        "laravel-echo",
        "pusher-js",
        "tailwind-merge",
        "jalali-moment",
        "vue3-zoomer",
        "@vue/devtools-core",
        "@vue/devtools-kit",
        "aos",
      ],
      exclude: ["ol/proj"],
    },
  },

  routeRules: {
    // "/api/*": { cache: { maxAge: 10 } },
    // "/**": {
    //   swr: 3600,
    // },
    // "/blog/**": {
    //   isr: true, // Enable ISR for all blog routes
    //   // or with specific duration:
    //   // isr: 60 * 60  // Revalidate every hour (in seconds)
    // },
    // "/products/**": {
    //   isr: 300, // Revalidate every 5 minutes
    // },
    // "/static/**": {
    //   static: true, // Always static (SSG)
    // },
    "/panel/**": {
      ssr: false,
      delayHydration: false,
    },
    "/cart/**": {
      ssr: false,
      delayHydration: false,
    },
  },

  nitro: {
    minify: true,
    // compressPublicAssets: true,
    compression: {
      gzip: true,
      // Optional: Configure compression level (1-9, higher is more compression)
      gzipLevel: 6, // Default is 6, balance between speed and compression
    },
    esbuild: {
      options: {
        drop: ["console", "debugger"],
      },
    },

    // // Prerender SSG => need "ssr: true" at the top of nuxt.config.ts
    // CAUTION: ISR requires a hosting platform that supports it (like Vercel, Netlify, etc.)
    // prerender: {
    //   // crawlLinks: true,
    //   routes: ["/sitemap.xml"],
    // },

    storage: {
      db: {
        driver: "fs",
        base: ".cache",
      },
    },

    // prerender: {
    //   crawlLinks: false,
    // },
  },

  compatibilityDate: "2025-02-04",

  // experimental: {
  //   payloadExtraction: false,
  // },

  fonts: {
    families: [
      ...Object.entries({
        100: "thin",
        300: "light",
        400: "normal",
        600: "semibold",
        700: "bold",
        800: "extrabold",
        900: "black",
        950: "extrablack",
      }).reduce(
        (arr, [weight, name]) => [
          ...arr,
          {
            name: "Yekan Bakh FaNum",
            src: `/fonts/YekanBakhFaNum-${name}.woff2`,
            weight,
            style: "normal",
            global: true,
          },
        ],
        [],
      ),
    ],
    provider: "none",
    display: "swap",
    preload: true,
  },
});
