import Toast, { POSITION, TYPE } from "vue-toastification";

const options = {
  position: POSITION.BOTTOM_RIGHT,
  type: TYPE.ERROR,
  maxToasts: 5,
};

export default defineNuxtPlugin((app) => {
  app.vueApp.use(Toast, options);
});
