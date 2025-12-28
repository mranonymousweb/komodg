export default defineEventHandler(async (event) => {
  const cachedResponse = await getCachedData(event, "sitemap");

  if (cachedResponse) return cachedResponse;

  const routes = [];

  routes.push({
    url: "/",
    changefreq: "daily",
    priority: 1.0,
  });

  try {
    const baseURL = useRuntimeConfig(event).public?.baseUrlFa;

    if (!baseURL || baseURL == "")
      throw createError({
        statusCode: 500,
        message: "baseURL does not found",
      });

    const response = await fetch(`${baseURL}/sitemap`);

    if (!response.ok) return routes;

    const dynamicRoutes = await response.json();

    Object.values(dynamicRoutes)
      .flat()
      .forEach((url) => {
        routes.push({
          url: url.toLowerCase(),
          changefreq: "daily",
          priority: 1.0,
        });
      });

    await setCachedData("sitemap", routes);
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }

  return routes;
});
