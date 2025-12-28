import { Constants } from "@/constants/global-constants";
import { version as currentVersion } from "../package.json";

export default defineNuxtPlugin(() => {
  const cacheVersion = localStorage.getItem(`${Constants.STORE_KEY}-version`);

  if (!cacheVersion) {
    localStorage.setItem(`${Constants.STORE_KEY}-version`, currentVersion);

    return;
  }

  if (cacheVersion == currentVersion) return;

  // CAUTION: Only works for https websites
  if (typeof caches != "undefined") {
    caches.keys().then((cacheNames) => {
      cacheNames.forEach((name) => {
        caches.delete(name);
      });
    });
  }

  // if ("serviceWorker" in navigator) {
  //   navigator.serviceWorker.getRegistrations().then((registrations) => {
  //     for (let registration of registrations) registration.unregister();
  //   });
  // }

  // document.cookie = name +'=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';

  localStorage.setItem(`${Constants.STORE_KEY}-version`, currentVersion);

  window.location.replace(window.location.href);
});
