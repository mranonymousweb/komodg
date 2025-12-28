<template>
  <div :style="isActive ? 'opacity: 1;' : 'opacity: 0;'">
    <div class="flex items-center justify-between py-1">
      <p
        v-if="timeLeft > 0"
        class="ml-auto text-12 font-semibold"
        :class="textColor"
      >
        <span v-if="days > 0">{{ days }} روز </span>
        <span dir="rtl"> {{ seconds }} : {{ minutes }} : {{ hours }} </span>
      </p>
      <p v-else class="ml-auto text-sm" :class="textColor">پایان یافته</p>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed, watch, onBeforeUnmount } from "vue";

  const emit = defineEmits(["onTimerEnds"]);

  const props = defineProps({
    dateTo: {
      type: String,
      default: "",
    },

    fromDate: {
      type: String,
      default: "",
    },

    textColor: {
      type: String,
      default: "text-red-600",
    },
    isDiscountValid: {
      type: Boolean,
      default: true,
    },
  });

  // Timer state
  const timeLeft = ref(0);
  const percentage = ref(0);
  let intervalId = null;

  // isActive => show/hide component
  const isActive = computed(
    () => props.dateTo && props.fromDate && props.isDiscountValid,
  );

  // Computed time parts
  const days = computed(() => Math.floor(timeLeft.value / (3600 * 24)));

  const hours = computed(() =>
    Math.floor((timeLeft.value / 3600) % 24)
      .toString()
      .padStart(2, "0"),
  );

  const minutes = computed(() =>
    Math.floor((timeLeft.value % 3600) / 60)
      .toString()
      .padStart(2, "0"),
  );

  const seconds = computed(() =>
    Math.floor(timeLeft.value % 60)
      .toString()
      .padStart(2, "0"),
  );

  function calculateTime() {
    const now = new Date().getTime();
    const end = new Date(props.dateTo).getTime();
    const start = new Date(props.fromDate).getTime();

    const totalDuration = end - start;
    const remaining = end - now;

    timeLeft.value = remaining / 1000;
    percentage.value = ((totalDuration - remaining) * 100) / totalDuration;
  }

  function startTimer() {
    if (intervalId) clearInterval(intervalId);

    intervalId = setInterval(() => {
      calculateTime();
      if (timeLeft.value <= 0) {
        clearInterval(intervalId);
        emit("onTimerEnds");
      }
    }, 1000);
  }

  // Auto start on mount or prop change
  watch(
    () => props.dateTo,
    (val) => {
      if (val) {
        calculateTime();
        startTimer();
      }
    },
    { immediate: true },
  );

  // Clean up
  onBeforeUnmount(() => {
    if (intervalId) clearInterval(intervalId);
  });
</script>
