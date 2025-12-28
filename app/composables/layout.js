import { useMenuStore } from "@/stores/menu";
import { useSettingStore } from "@/stores/setting";
import { useUserStore } from "@/stores/user";

export async function useLayouts() {
  const { $cancelPendingRequests } = useNuxtApp();

  const route = useRoute();
  const settingStore = useSettingStore();
  const menuStore = useMenuStore();
  const userStore = useUserStore();

  watch(route, (_, old) => {
    if (!old) return;

    settingStore.getSettings();
    $cancelPendingRequests();
    userStore.exitIfExpired();
  });

  onMounted(() => {
    userStore.exitIfExpired();
  });

  await callOnce(async () => {
    console.time("layout_requests");
    await Promise.all([settingStore.getSettings(), menuStore.getMenus()]);
    console.timeEnd("layout_requests");
  });

  return {};
}
