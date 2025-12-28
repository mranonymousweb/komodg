export default defineEventHandler(async (event) => {
  const storage = useStorage("db");
  const cacheKey = getRouterParam(event, "cacheKey");

  try {
    if (cacheKey == "all") {
      const keys = await storage.getKeys();
      await Promise.all(keys.map((key) => storage.removeItem(key)));
    } else await storage.removeItem(cacheKey);

    return { success: true, message: `Cleared cache entry: ${cacheKey}` };
  } catch {
    throw createError({
      statusCode: 404,
      message: "Cache entry not found",
    });
  }
});
