export default defineEventHandler(async () => {
  const storage = useStorage("db");

  try {
    const keys = await storage.getKeys();

    return keys;
  } catch {
    throw createError({
      statusCode: 500,
      message: "Failed to retrieve cache keys",
    });
  }
});
