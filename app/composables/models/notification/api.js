import { useGlobalApi } from "@/composables/models/globalApi";
import { useUserStore } from "@/stores/user";

const model = "notification";

/**
 * @typedef {Object} notificationApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingNotification - Indicates if notification is loading
 * @property {Ref<Object>}    notification - notification data
 * @property {Ref<Array>}     notifications - notification list
 * @property {Ref<number>}    notificationsPage - current page for notification list (if it's noPaginated)
 * @property {Ref<number>}    notificationsPagesLength - notification list (if it's noPaginated)
 * @property {Ref<number>}    messagesCount - unread messages count
 *
 * METHODS =>
 * @property {function}       setLoadingNotification - set loading
 *
 * @property {function}       getNotification - get a single notification
 * @property {function}       getNotifications - get a list of notifications
 * @property {function}       getUserNotifications - get a list notifications which are created by current user
 * @property {function}       getAllNotifications - get a noPaginated list of notifications
 * @property {function}       createNotification - create a notification
 * @property {function}       updateNotification - update a notification
 * @property {function}       destroyNotification - delete a notification
 * @property {function}       readNotification - read a notification
 */

/**
 * @returns {notificationApi} - An object with properties and functions based on the model
 */

export const useNotificationApi = () => {
  const modelApi = useGlobalApi(model);
  const messagesCount = ref(0);

  const userStore = useUserStore();

  return {
    ...modelApi,
    messagesCount,
    getUserNotifications: async () => {
      if (!userStore.user?.id) return;

      const response = await modelApi.call("getUser", {
        only_unread: true,
      });

      if (response.failed) return;

      modelApi.notifications.value = response.data?.notifications;
      // messagesCount.value = response.data?.notifications;

      return response;
    },
    readNotification: async (id) => {
      const response = await modelApi.call("read", id);
      if (response.failed) return;

      return response;
    },
  };
};
