import createPersistedPlugin from "@/constants/persistence";
import Constants from "@/constants/global-constants";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.$pinia.use(createPersistedPlugin({ key: Constants.STORE_KEY }));
});
