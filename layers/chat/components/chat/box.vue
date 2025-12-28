<!-- eslint-disable vue/require-toggle-inside-transition -->
<template>
  <div
    class="flex h-[calc(100dvh-85px)] items-center justify-center bg-primary/10 px-0 py-4 md:rounded-16 lg:h-[calc(100dvh-180px)]"
  >
    <div v-if="conversationId" class="flex h-full w-full flex-col">
      <elements-box-item-48
        :img="
          conversation?.[
            userStore.user?.id == conversation?.user?.id ? 'create_by' : 'user'
          ]?.avatar || '/img/default.jpg'
        "
        :fullName="
          conversation?.[
            userStore.user?.id == conversation?.user?.id ? 'create_by' : 'user'
          ]?.first_name
        "
        :timestamp="conversation?.last_message_time || new Date().getTime()"
        class="px-md-10 px-6 pb-4 pt-0"
        :hasIcon="$display.smAndDown"
        @btnClick="goBack"
      />
      <!-- <pre>      {{ conversation.product }}</pre> -->
      <elements-box-item-49
        :img="conversation?.product?.gallery?.[0]"
        :title="conversation?.product?.name"
        :code="conversation?.product?.code"
        class="mx-md-6 mx-6 px-6"
      />

      <div
        class="chat-box pr-md-4 px-md-6 mt-4 flex h-full flex-1 flex-col overflow-y-auto"
      >
        <base-scroll-infinite
          :loading="loading && !autoLoading"
          element-id="messages-box"
          class="messages-container custom-scrollbar flex flex-1 flex-col-reverse overflow-y-auto"
          @getNextPage="loadMore"
        >
          <div class="flex flex-col-reverse gap-x-6 p-4 md:mx-3" dir="ltr">
            <elements-image-box-item-30
              v-for="(_message, i) in messages"
              :key="_message?.id ?? i"
              :inverted="userStore.user?.id != _message?.create_by?.id"
              :textBg="
                userStore.user?.id === _message?.create_by?.id
                  ? '!bg-primary text-white'
                  : '!bg-light-gray-2  !text-black'
              "
              :message="_message?.message"
              :media="_message?.media"
              :class="
                userStore.user?.id === _message?.create_by?.id
                  ? 'self-end'
                  : 'self-start'
              "
              class="!w-full"
              :img="_message?.create_by?.avatar"
              :type="_message?.type"
              :userImage="
                userStore.user?.id === _message?.create_by?.id
                  ? 'flex-row-reverse items-end'
                  : 'flex-row items-end'
              "
              :createdAt="_message?.created_at"
            />
          </div>
        </base-scroll-infinite>

        <form-container
          ref="form"
          class="input-container mx-auto w-[96%] rounded-16 border-gray-200"
        >
          <div class="relative rounded-16 border border-primary bg-white p-1">
            <div
              v-if="isRecording"
              class="absolute left-4 right-4 top-auto z-10 flex w-[80%] items-center justify-between rounded-16 bg-white px-4 py-2"
            >
              <div class="flex items-center gap-2 !p-0 text-primary">
                <nuxt-icon
                  name="mdi:record-circle-outline"
                  class="animate-pulse text-red-500"
                  size="24"
                />
                <span class="text-12">در حال ضبط صدا...</span>
              </div>
              <span class="text-sm text-gray-500">
                {{ recordingTime }} ثانیه
              </span>
            </div>
            <div class="flex items-center">
              <label
                class="flex w-10 cursor-pointer items-center justify-center rounded-full font-bold text-blue-500 transition-all hover:bg-blue-100"
              >
                <nuxt-icon
                  name="mdi-paperclip"
                  size="24px"
                  class="text-blue-600"
                />
                <input
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="handleImageUpload"
                />
              </label>
              <form-text-field
                v-model="message"
                :loading="loading"
                background-color="white"
                placeholder="پیام خود را بنویسید..."
                :rules="[rules.required]"
                :hide-details="true"
                :appendIcon="getAppendIcon"
                class="w-[100%]"
                iconClass="text-primary bg-transparent  hover:bg-transparent transition-transform duration-200 hover:scale-110 active:scale-100 "
                @keydown.enter="handleAppendClick"
                @click:append="handleAppendClick"
              />
            </div>

            <transition name="fade">
              <div
                v-if="recordedAudio"
                class="absolute inset-0 z-20 flex w-[50%] items-center justify-between rounded-16 bg-white px-3 py-2 shadow-sm sm:w-[80%]"
              >
                <audio :src="recordedAudio" controls class="h-8 w-[90%]" />
                <button
                  class="ml-2 rounded-full border-none bg-transparent p-1"
                  @click="recordedAudio = null"
                >
                  <nuxt-icon
                    size="24"
                    name="mdi:close-circle-outline"
                    class="text-red-500"
                  />
                </button>
              </div>
            </transition>
            <transition name="fade">
              <div
                v-if="selectedImage"
                class="absolute inset-0 z-20 flex w-[50%] items-center justify-between rounded-16 bg-white px-3 py-2 shadow-sm sm:w-[80%]"
              >
                <div class="relative flex items-center gap-3">
                  <div
                    class="h-10 w-10 flex-shrink-0 overflow-hidden rounded-md md:h-12 md:w-12"
                  >
                    <base-img
                      :src="selectedImage.preview"
                      class="h-full w-full object-cover"
                    />
                  </div>

                  <p class="max-w-[180px] truncate text-14 text-gray-700">
                    {{ selectedImage.file?.name }}
                  </p>
                </div>
                <button
                  class="ml-2 rounded-full border-none bg-transparent p-1"
                  @click="selectedImage = null"
                >
                  <nuxt-icon
                    size="20"
                    name="mdi:close-circle-outline"
                    class="text-red-500"
                  />
                </button>
              </div>
            </transition>
          </div>
        </form-container>
      </div>
    </div>
    <div v-else class="tertiary-text text-center">
      <span>لطفاً یک گفتگو را برای شروع پیام انتخاب کنید.</span>
    </div>
  </div>
</template>

<script setup>
  import { useRuntimeConfig } from "nuxt/app";

  import { useMessageApi } from "@@/layers/chat/composables/models/message/api";
  import { useUserStore } from "@/stores/user";
  import { useEcho } from "@/composables/echo";

  const props = defineProps({
    userId: {
      type: String,
      default: "",
    },
    conversationId: {
      type: String,
      default: "",
    },
    conversation: {
      type: Object,
      default: () => ({}),
    },
  });

  const route = useRoute();
  const router = useRouter();
  const config = useRuntimeConfig();
  const chatMode = config.public.chatMode || "polling";
  const userStore = useUserStore();
  const isRecording = ref(false);
  const recordedAudio = ref(null);
  let mediaRecorder = null;
  let audioChunks = [];
  let pollingInterval = null;
  const selectedImage = ref(null);

  const recordingTime = ref(0);
  let recordingTimer = null;

  const { createMessage, loadingMessage, messages, getMessageConversations } =
    useMessageApi();

  const { openPrivateChannel, closePrivateChannel } = useEcho();

  const autoLoading = ref(false);
  const message = ref("");
  const loading = ref(false);

  const getAppendIcon = computed(() => {
    if (loading.value) return "mdi-loading";
    if (isRecording.value) return "mdi-stop-circle-outline";

    if (message.value || recordedAudio.value || selectedImage.value)
      return "mdi-send-outline";

    return "mdi-microphone-outline";
  });

  const goBack = () => {
    router.go(-1);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    selectedImage.value = {
      file,
      preview: URL.createObjectURL(file),
    };
    console.log("file", file);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];
      isRecording.value = true;

      recordingTime.value = 0;
      recordingTimer = setInterval(() => {
        recordingTime.value++;
      }, 1000);

      mediaRecorder.ondataavailable = (e) => {
        audioChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        recordedAudio.value = URL.createObjectURL(blob);
        isRecording.value = false;

        if (recordingTimer) clearInterval(recordingTimer);
      };

      mediaRecorder.start();
    } catch (err) {
      console.error("Microphone access denied:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording.value) {
      mediaRecorder.stop();
    }

    if (recordingTimer) clearInterval(recordingTimer);
  };

  const getFirstPage = async () => {
    autoLoading.value = true;
    const oldMessages = [...messages.value];

    const response = await getMessageConversations(route.query.id);

    if (response?.failed) return;

    const lastMessageIdx = response?.data?.data?.findIndex(
      (message) => message.id == oldMessages[0]?.id,
    );

    const data = Array.isArray(response?.data?.data) ? response.data.data : [];

    const newMessages =
      lastMessageIdx >= 0 ? data.slice(0, lastMessageIdx) : data;

    const old = Array.isArray(oldMessages) ? oldMessages : [];

    messages.value = [...newMessages, ...old];

    autoLoading.value = false;
  };

  const openChannels = () => {
    if (!userStore.user?.id) return;

    openPrivateChannel(
      `message.${userStore.user?.id}.${props.conversationId}`,
      {
        MessageEvent: (event) => {
          addItem(event.message);
        },
      },
    );
  };

  const scrollToBottom = () => {
    nextTick(() => {
      const element = document.getElementById("messages-box");
      if (element) element.scrollTop = 0;
    });
  };

  const stopPolling = () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  };

  watch(
    () => props.conversationId,
    () => {
      stopPolling();
      closePrivateChannel();

      if (!props.conversationId) return;

      if (chatMode == "socket") {
        openChannels();
        refresh();
      } else {
        getFirstPage();
      }
    },
    { immediate: true },
  );

  const handleSend = async () => {
    if (loadingMessage.value || loading.value) return;
    loading.value = true;
    console.log("selectedImage", selectedImage.value);

    try {
      const formData = new FormData();
      let hasData = false;

      if (recordedAudio.value && audioChunks.length) {
        const blob = new Blob(audioChunks, { type: "audio/webm" });
        formData.append("media", blob, "voice.webm");
        formData.append("type", 1);

        hasData = true;
      }

      if (selectedImage.value) {
        formData.append("media", selectedImage.value.file);
        formData.append("type", 2);

        hasData = true;
      }

      if (message.value) {
        formData.append("message", message.value);

        hasData = true;
      }

      if (!hasData) return;

      formData.append("conversation_id", props.conversationId);
      formData.append("user_id", props.userId);

      const response = await createMessage(formData, "create", false);

      if (!response.failed) {
        if (chatMode === "socket") addItem(response.data);
        else await getFirstPage();

        recordedAudio.value = null;
        audioChunks = [];
        selectedImage.value = null;
        message.value = "";
      }
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
      scrollToBottom();
    }
  };

  const handleAppendClick = async () => {
    if (isRecording.value) {
      stopRecording();

      return;
    }

    if (recordedAudio.value || selectedImage.value || message.value) {
      await handleSend();

      return;
    }

    startRecording();
  };

  onMounted(() => {
    scrollToBottom();
    if (chatMode === "polling" && props.conversationId) {
      pollingInterval = setInterval(() => {
        getFirstPage();
      }, 5000);
    }
  });

  onBeforeUnmount(() => {
    closePrivateChannel();
    stopPolling();
  });
</script>

<style scoped lang="scss">
  .chat-box {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .messages-container {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column-reverse;
  }

  .input-container {
    position: sticky;
    bottom: 0;
    background: white;
  }

  audio {
    height: 32px;
  }
  .fade-enter-active,
  .fade-leave-active {
    transition: all 0.2s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    transform: translateY(-5px);
  }

  @keyframes pulse-bg {
    from {
      background-color: rgba(59, 130, 246, 0.1);
    }
    to {
      background-color: rgba(59, 130, 246, 0.25);
    }
  }

  .voice-preview-container {
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.08);
    transition: all 0.2s ease;
  }
</style>
