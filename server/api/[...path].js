export default defineEventHandler(async (event) => {
  const sanitizeFilename = (str) =>
    str.replace(/[^a-zA-Z0-9-\u0600-\u06FF_]+/g, "_").replace(/_{2,}/g, "_");

  const baseURL = useRuntimeConfig(event).public?.baseUrlFa;

  if (!baseURL || baseURL == "")
    throw createError({
      statusCode: 500,
      message: "baseURL does not found",
    });

  const path = getRouterParam(event, "path");
  const query = getQuery(event);
  const headers = getHeaders(event);

  let body;
  if (["POST", "PUT", "PATCH"].includes(event.method))
    body = await readBody(event);

  const cacheKey = sanitizeFilename(
    `${path}${query ? `${JSON.stringify(query)}` : ""}`,
  );

  const cacheTtl = query.ttl ?? 1 * 60 * 60; // 1 hour in seconds

  const {
    data: cachedData,
    isFresh,
    isStale,
  } = await getCachedData(event, cacheKey, cacheTtl);

  if (isFresh) return cachedData;

  const request = async () => {
    const data = await $fetch(`${baseURL}/${path}`, {
      timeout: 60000,
      method: event.method,
      params: query,
      body,
      headers: {
        authorization: headers?.authorization,
      },
    });

    await setCachedData(cacheKey, data);

    return data;
  };

  if (isStale) {
    setImmediate(async () => {
      try {
        await request();
      } catch (err) {
        void err;
      }
    });

    return cachedData;
  }

  try {
    const data = await request();

    return data;
  } catch (error) {
    if (cachedData) return cachedData;

    throw createError({
      statusCode: error.statusCode || 500,
      message:
        error.data?.message || error.message || "An unknown error occurred.",
      data: error.data,
    });
  }
});
