<template>
  <div>
    <div
      class="flex h-full w-full flex-col items-center justify-center px-6 sm:my-0"
    >
      <h2 class="mb-4 text-xl font-bold">احراز هویت</h2>

      <div class="relative mb-4">
        <base-btn
          v-if="!isRecording"
          class="gradient-button flex items-center justify-center rounded-full"
          @click="startRecording"
        >
          🎤
        </base-btn>
        <base-btn
          v-else
          class="gradient-active-button pulse-effect flex items-center justify-center rounded-full"
          @click="stopRecording"
        >
          🎤
        </base-btn>
      </div>

      <div
        v-if="audioURL && !isRecording && !loading"
        class="mt-2 w-full rounded-lg"
      >
        <audio :src="audioURL" controls class="w-full" />
      </div>

      <base-btn
        block
        rounded="lg"
        class="mt-6 w-full rounded-lg bg-primary px-4 py-2 text-white"
        :loading="loadingUser"
        @click="submit"
      >
        {{
          isRecording ? "در حال ضبط..." : loading ? "در حال ارسال..." : "ثبت"
        }}
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  import { useUserApi } from "@/composables/models/user/api";

  const route = useRoute();
  const router = useRouter();

  const { uploadVoice, loadingUser } = useUserApi();

  const loading = ref(false);
  const audioChunks = ref([]);
  const audioRecorder = ref(null);
  const audioURL = ref(null);
  const isRecording = ref(false);

  const startRecording = () => {
    audioChunks.value = [];
    audioRecorder.value?.start();
    isRecording.value = true;
  };

  const stopRecording = () => {
    audioRecorder.value?.stop();
    isRecording.value = false;
  };

  const submit = async () => {
    if (!audioChunks.value.length) {
      showErrorMessage(636);

      return;
    }

    loading.value = true;
    try {
      const blobObj = new Blob(audioChunks.value, { type: "audio/mp3" });
      console.log("blobObj", blobObj);

      if (blobObj) {
        const data = new FormData();
        data.append("voice", blobObj);
        const response = await uploadVoice(data);
        if (response.failed) return;
        showMessage(1002);

        if (route.query.from) router.replace(route.query.from);
        else router.push("/panel/dashboard");
      }
    } catch (error) {
      console.error("Error uploading voice:", error);
      showErrorMessage(error);
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        audioRecorder.value = new MediaRecorder(stream);

        audioRecorder.value.addEventListener("dataavailable", (e) => {
          audioChunks.value.push(e.data);
        });

        audioRecorder.value.addEventListener("stop", () => {
          const blob = new Blob(audioChunks.value, { type: "audio/mp3" });
          audioURL.value = URL.createObjectURL(blob);
        });
      })
      .catch((err) => {
        console.error("Microphone error:", err);
      });
  });
</script>

<style scoped lang="scss">
  .gradient-button {
    background: linear-gradient(45deg, #4a9175, #5caf90);
    width: 100px;
    height: 100px;
    font-size: 40px;
  }

  .gradient-active-button {
    background: linear-gradient(45deg, #4a9175, #5caf90);
    width: 160px;
    height: 160px;
    font-size: 40px;
  }

  .pulse-effect {
    box-shadow: 0 0 0 rgba(33, 150, 243, 0.8);
    animation: pulse 0.9s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(92, 175, 144, 0.6);
    }
    70% {
      box-shadow: 0 0 0 20px rgba(92, 175, 144, 0.6);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(92, 175, 144, 0.6);
    }
  }
</style>
