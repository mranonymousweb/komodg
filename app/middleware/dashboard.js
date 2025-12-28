import { useUserStore } from "@/stores/user";

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return;

  const userStore = useUserStore();

  if (!userStore.isLoggedIn) return navigateTo("/");
});
