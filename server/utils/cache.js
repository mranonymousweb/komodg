export async function getCachedData(event, cacheKey, cacheTtl = 24 * 60 * 60) {
  try {
    const storage = useStorage("db");

    const cachedResponse = await storage.getItem(cacheKey);

    if (!cachedResponse) throw "error in getting cachedResponse";

    const isFresh =
      cachedResponse?.mtime &&
      Date.now() - cachedResponse.mtime < cacheTtl * 1000;

    const isStale = cachedResponse && !isFresh;

    setHeader(
      event,
      "X-Cache-Status",
      isFresh ? "HIT" : isStale ? "STALE" : "MISS",
    );

    if (isFresh || isStale)
      return { data: cachedResponse.data, isFresh, isStale };
  } catch (error) {
    setHeader(event, "X-Cache-Status", "MISS");
    console.log("error in getting cache", error);
  }

  return { data: null, isFresh: false, isStale: false };
}

export async function setCachedData(cacheKey, data) {
  try {
    const storage = useStorage("db");

    await storage.setItem(cacheKey, {
      data: data,
      mtime: new Date().getTime(),
    });
  } catch (error) {
    console.log("error in setting cache", error);
  }
}
