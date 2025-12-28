<template>
  <div class="expand text-center">
    <div v-if="isDisabled" class="dark-gray-text w-full text-center text-12">
      ارسال مجدد کد پس از {{ timer }} ثانیه
    </div>
    <div
      v-else
      class="dark-gray-text w-full cursor-pointer text-center text-14"
      @click="sendingCode"
    >
      ارسال مجدد کد
    </div>
  </div>
</template>

<script setup>
  import { useOtpApi } from "@/composables/models/otp/api";

  const props = defineProps({
    cellphone: {
      type: String,
      default: "",
    },
    initTime: {
      type: Number,
      default: 20,
    },
  });

  const timer = ref(props.initTime);
  const isDisabled = ref(false);
  let intervalId;

  const { createOtp } = useOtpApi();

  onMounted(() => {
    startTimer();
  });

  const startTimer = () => {
    isDisabled.value = true;
    timer.value = props.initTime;

    intervalId = setInterval(() => {
      if (timer.value > 0) {
        timer.value -= 1;
      } else {
        clearInterval(intervalId);
        isDisabled.value = false;
      }
    }, 1000);
  };

  const sendingCode = async () => {
    const data = new FormData();
    data.append("cellphone", props.cellphone);
    await createOtp(data);
    startTimer();
  };
</script>
