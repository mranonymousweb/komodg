export default defineNuxtRouteMiddleware((to) => {
  const currentPath = decodeURI(to.path);
  const lowerCasePath = currentPath.toLowerCase();

  if (currentPath == lowerCasePath) return;

  return navigateTo(
    {
      path: lowerCasePath,
      query: to.query,
      hash: to.hash,
    },
    {
      redirectCode: 301,
    },
  );
});
