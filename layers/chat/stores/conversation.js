import { defineStore } from "pinia";
import services from "../services";

export const useConversationStore = defineStore("conversation", () => {
  const {
    infiniteItems: conversations,
    loading: loadingConversation,
    page: conversationsPage,
    loadMore: getMoreConversations,
    refresh: getConversations,
    addItem: addConversation,
    conversationsPagesLength,
  } = useInfiniteList((params) => services.conversation.get(null, params), {
    nestedKey: "",
  });

  const setConversations = (_conversations) => {
    conversations.value = _conversations;
  };

  return {
    getConversations,
    getMoreConversations,
    addConversation,
    conversations,
    loadingConversation,
    conversationsPage,
    conversationsPagesLength,
    setConversations,
  };
});
