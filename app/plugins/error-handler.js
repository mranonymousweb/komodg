export default defineNuxtPlugin((nuxtApp) => {
  /* eslint-disable quotes */
  const whiteLists = {
    warning: [
      'Delete operation on key "cacheSize" failed: target is readonly',
      "ol-options",
      "the map container's width or height are 0",
      "Invalid watch source: falseA watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types",
    ],
  };

  //   let errorCount = 0;

  nuxtApp.vueApp.config.errorHandler = (err) => {
    // errorCount++;
    // if (errorCount > 5) {
    //   console.error(
    //     "Too many recursive errors, stopping further error handling.",
    //   );
    //   return;
    // }

    console.error("Error handler:", err);
  };

  nuxtApp.vueApp.config.warnHandler = (msg, instance, trace) => {
    if (whiteLists.warning.some((str) => msg.includes(str))) return;

    if (import.meta.client) {
      const componentName =
        instance?.$.type?.__name || instance?.$.type?.name || "Unknown";

      console.warn(
        "Warning handler:",
        msg.trim(),
        `\nComponent: ${componentName}`,
        trace,
        instance,
      );
    }
  };

  if (process.env.NODE_ENV === "production") {
    console.log = () => {};
    console.error = () => {};
    console.warn = () => {};
  }
});
