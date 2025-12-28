import { rules } from "../utils/form-rules";

export const Constants = Object.freeze({
  STORE_KEY: "shop",
  WEBSITE_TITLE: "کمد گردی",
  WEBSITE_URL: "https://api.komodgardi.com",

  SSR: false,

  // no connection dialog
  WITH_NO_CONNECTION_DIALOG: true,

  // Idle dialog
  WITH_IDLE_DIALOG: false,
  IDLE_TIME: 5000,
  IDLE_ROUTES: [
    // "/"
  ],

  rules,
});

export default Constants;
