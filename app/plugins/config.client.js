export const baseURLs = {};

const setURLs = (config) => {
  if (!config) return;

  Object.keys(config).forEach((key) => {
    baseURLs[key] = config[key];
  });
};

export default defineNuxtPlugin(async () => {
  try {
    const config = useRuntimeConfig();

    const urls = Object.entries(config.public).reduce(
      (obj, [key, value]) =>
        key.includes("baseUrl") ? { ...obj, [key]: value } : obj,
      {},
    );

    if (!config.public?.baseUrlFa) throw "not found";

    setURLs(urls);
  } catch (error) {
    console.error("Error loading configuration:", error);
  }
});
