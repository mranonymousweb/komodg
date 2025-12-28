import { defineStore } from "pinia";
import Constants from "@/constants/global-constants";
import { useNotificationApi } from "@/composables/models/notification/api";

export const useUserStore = defineStore("user", () => {
  const user = ref(null);
  const counties = ref([]);

  const {
    notifications,
    getUserNotifications,
    readNotification,
    loadingNotification,
    getAllNotifications,
  } = useNotificationApi();

  const setWallet = (wallet) => {
    user.value = {
      ...user.value,
      ...wallet,
    };
  };

  const setUser = (_user) => {
    user.value = {
      ...user.value,
      ..._user,
    };
  };

  const setUserNotification = (_notifications) => {
    notifications.value = _notifications;
  };

  const exit = () => {
    const tokenCookie = useCookie(`${Constants.STORE_KEY}-token`);
    tokenCookie.value = null;

    localStorage.removeItem(`${Constants.STORE_KEY}-user`);
    user.value = {};
    notifications.value = [];
  };

  const exitIfExpired = () => {
    const token = useCookie(`${Constants.STORE_KEY}-token`);
    if (!token.value) exit();
  };

  const isLoggedIn = computed(() => {
    const token = useCookie(`${Constants.STORE_KEY}-token`);

    return !!token.value;
  });

  return {
    persist: true,
    user,
    notifications,
    counties,
    setWallet,
    setUser,
    setUserNotification,
    getUserNotifications,
    exit,
    exitIfExpired,
    isLoggedIn,
    readNotification,
    loadingNotification,
    getAllNotifications,
  };
});
