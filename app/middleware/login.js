import { useUserStore } from "@/stores/user";

export default defineNuxtRouteMiddleware((to) => {
  const userStore = useUserStore();

  if (!userStore.isLoggedIn) {
    return navigateTo({
      path: "/login",
      query: {
        from: to.path,
      },
    });
  }
});
