<template>
  <div class="chat-list h-full overflow-hidden bg-primary/15 md:rounded-16">
    <div
      v-if="
        conversationStore.loadingConversation && oldConversations.length === 0
      "
      class="px-4 pt-2 lg:h-[calc(100dvh-197px)]"
    >
      <base-skeleton
        v-for="i in 10"
        :key="'chat-list-skeleton-' + i"
        contentClass="mb-3 rounded-12"
        height="100px"
      />
    </div>
    <base-scroll-infinite
      v-else-if="oldConversations.length > 0"
      :loading="loadingConversation"
      class="scroll dir:ltr overflow-y-auto p-2 pb-0 lg:h-[calc(100dvh-197px)]"
      dir="ltr"
      @getNextPage="getNextPage"
    >
      <div v-for="(item, index) in oldConversations" :key="index" class="rtl">
        <nuxt-link :to="`/chat?id=${item.id}`">
          <elements-box-item-48
            :img="
              item?.[
                userStore.user?.id == item?.user?.id ? 'create_by' : 'user'
              ]?.avatar || '/img/default.jpg'
            "
            :fullName="
              item?.[
                userStore.user?.id == item?.user?.id ? 'create_by' : 'user'
              ]?.first_name
            "
            :timestamp="item?.last_message_time || new Date().getTime()"
            :isUnread="item?.unread_messages > 0"
            class="cursor-pointer px-6 py-4"
            :isActive="activeIndex === index || route.query.id === item.id"
            @click="handleReadMessage(index)"
          >
            <div class="mt-2 w-full">
              <div class="wrap-anywhere line-clamp-1 text-12">
                {{ item.last_message || "&nbsp;" }}
              </div>
            </div>
            <div class="mt-2 flex items-center">
              <nuxt-icon name="mdi:file" />
              <div class="mr-1 line-clamp-1 text-12">
                {{ item?.product?.name }}
              </div>
            </div>
          </elements-box-item-48>
        </nuxt-link>

        <base-divider class="mx-2" />
      </div>
    </base-scroll-infinite>
    <div v-else class="flex h-full w-full items-center justify-center">
      مکالمه ای وجود ندارد.
    </div>
  </div>
</template>

<script setup>
  import { useConversationStore } from "@@/layers/chat/stores/conversation";
  import { useUserStore } from "@/stores/user";

  const conversationStore = useConversationStore();
  const userStore = useUserStore();
  const activeIndex = ref(null);
  const route = useRoute();

  const config = useRuntimeConfig();
  const chatMode = config.public.chatMode;
  const { openPrivateChannel } = useEcho();
  const pollingInterval = ref(null);
  const oldConversations = ref([]);

  const handleReadMessage = (index) => {
    activeIndex.value = index;

    conversationStore.setConversations(
      conversationStore.conversations.map((conversation, i) =>
        i == index ? { ...conversation, unread_messages: 0 } : conversation,
      ),
    );
  };

  const stopPolling = () => {
    if (pollingInterval.value) {
      clearInterval(pollingInterval.value);
      pollingInterval.value = null;
    }
  };

  const startPolling = async () => {
    stopPolling();
    if (!oldConversations.value.length) {
      await conversationStore.getConversations();
      console.log(
        "conversationStore.conversations",
        conversationStore.conversations,
      );

      oldConversations.value.push(...conversationStore.conversations);
    }

    // TODO: Not in use right now, but required for future implementation. Keep it!

    // pollingInterval.value = setInterval(async () => {
    //   await conversationStore.getConversations();
    //   const newConversations = conversationStore.conversations.filter(
    //     (conv) =>
    //       !oldConversations.value.some((oldConv) => oldConv.id === conv.id),
    //   );

    //   oldConversations.value.push(...newConversations);
    // }, 10000);
  };

  const getNextPage = async () => {
    if (
      conversationStore.loadingConversation ||
      conversationStore.conversationsPage >
        conversationStore.conversationsPagesLength
    )
      return;

    conversationStore.conversationsPage += 1;

    const response = await conversationStore.getConversations(
      conversationStore.conversationsPage,
      { with: ["createBy", "user", "model"] },
    );

    if (response.failed) return;
    oldConversations.value.push(...conversationStore.conversations);

    conversationStore.conversations = [
      ...oldConversations.value,
      ...conversationStore.conversations,
    ];
  };

  onMounted(async () => {
    if (chatMode == "polling") {
      startPolling();
    } else {
      await conversationStore.getConversations();
      openPrivateChannel(`conversations.${userStore.user?.id}`, {
        ConversationCreateEvent: (event) => {
          conversationStore.add(event.conversation);
        },
      });
    }
  });

  onBeforeUnmount(() => {
    stopPolling();
  });
</script>
