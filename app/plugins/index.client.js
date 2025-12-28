import moment from "jalali-moment";

export default defineNuxtPlugin(() => {
  // nuxtApp.vueApp.config.productionTip = false;
  moment.locale("fa");
});
