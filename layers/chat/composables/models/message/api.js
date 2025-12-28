import { useGlobalApi } from "@/composables/models/globalApi";

const model = "message";

/**
 * @typedef {Object} messageApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingMessage - Indicates if message is loading
 * @property {Ref<Object>}    message - message data
 * @property {Ref<Array>}     messages - message list
 * @property {Ref<number>}    messagesPage - current page for message list (if it's noPaginated)
 * @property {Ref<number>}    messagesPagesLength - message list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingMessage - set loading
 *
 * @property {function}       getMessage - get a single message
 * @property {function}       getMessages - get a list of messages
 * @property {function}       getUserMessages - get a list messages which are created by current user
 * @property {function}       getAllMessages - get a noPaginated list of messages
 * @property {function}       createMessage - create a message
 * @property {function}       updateMessage - update a message
 * @property {function}       destroyMessage - delete a message
 * @property {function}       getMessageConversations - get messages
 *
 */

/**
 * @returns {messageApi} - An object with properties and functions based on the model
 */

export const useMessageApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    getMessageConversations: async (id, page) => {
      if (!id) return;

      const response = await modelApi.call("getMessages", id, page);

      if (response.failed) return;

      modelApi.messages.value = response.data;
      modelApi.messagesPagesLength = response.data?.last_page;

      return response;
    },
  };
};
