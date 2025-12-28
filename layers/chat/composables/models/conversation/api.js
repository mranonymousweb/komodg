import { useGlobalApi } from "@/composables/models/globalApi";
import { useUserStore } from "@/stores/user";

const model = "conversation";

/**
 * @typedef {Object} conversationApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingConversation - Indicates if conversation is loading
 * @property {Ref<Object>}    conversation - conversation data
 * @property {Ref<Array>}     conversations - conversation list
 * @property {Ref<number>}    conversationsPage - current page for conversation list (if it's noPaginated)
 * @property {Ref<number>}    conversationsPagesLength - conversation list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingConversation - set loading
 *
 * @property {function}       getConversation - get a single conversation
 * @property {function}       getConversations - get a list of conversations
 * @property {function}       getAllConversations - get a noPaginated list of conversations
 * @property {function}       createConversation - create a conversation
 * @property {function}       updateConversation - update a conversation
 * @property {function}       destroyConversation - delete a conversation
 * @property {function}       getChat - get a single chat
 */

/**
 * @returns {conversationApi} - An object with properties and functions based on the model
 */

export const useConversationApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    async getChat(warehouse_id, host_id) {
      const userStore = useUserStore();

      if (!userStore.user) {
        showErrorMessage(602);

        return;
      }

      const response = await modelApi.call(
        "getChat",
        postPrepare({
          warehouse_id: warehouse_id,
          user_id: host_id,
        }),
      );

      if (response.failed) return response;

      modelApi.conversation.value = response.data;

      return response;
    },
    async createProductConversation(product_id, user_id, message) {
      const userStore = useUserStore();

      if (!userStore.user) {
        showErrorMessage(602);

        return;
      }

      const response = await modelApi.call(
        "createProductConversation",
        postPrepare({
          product_id: product_id,
          user_id: user_id,
          message: message,
        }),
      );

      if (response.failed) return response;

      modelApi.conversation.value = response.data;

      return response;
    },
  };
};
