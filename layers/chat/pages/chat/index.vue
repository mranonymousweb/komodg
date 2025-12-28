<template>
  <div>
    <chat-box
      :key="selectedConversation.id ?? route.query.id"
      :userId="selectedConversation.user?.id"
      :conversation="selectedConversation"
      :conversationId="route.query.id"
    />
  </div>
</template>

<script setup>
  import { useConversationStore } from "@@/layers/chat/stores/conversation";

  definePageMeta({
    layout: "chat",
    // middleware: "dashboard",
  });

  const conversationStore = useConversationStore();

  const route = useRoute();

  const selectedConversation = computed(
    () =>
      conversationStore?.conversations?.find(
        (item) => item.id === route.query.id,
      ) || {},
  );
</script>
