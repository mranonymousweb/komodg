// eslint-disable-next-line import/no-mutable-exports
let localeProps;

export { localeProps };

export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n;

  localeProps = i18n?.localeProperties;

  nuxtApp.provide("localeProps", localeProps);
  nuxtApp.provide("isRTL", () => i18n?.localeProperties?.dir === "rtl");
});
