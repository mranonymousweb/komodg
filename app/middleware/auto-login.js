import { useUserStore } from "@/stores/user";

export default defineNuxtRouteMiddleware((to, from) => {
  const userStore = useUserStore();

  if (!userStore.user?.id) return;

  if (from.path == "/login") return navigateTo("/panel/dashboard");

  if (from.path == "/admin/login" && userStore.user.roleName == "admin")
    return navigateTo("/admin/dashboard");
});
