<template>
  <p v-if="time > 0">
    {{ hours }}:{{ minutes }}:{{ seconds }}
  </p>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from "vue";

const emit = defineEmits(["onTimerEnds"]);

const props = defineProps({
  dateTo: { type: String, required: true },
  fromDate: { type: String, required: true },
});

const time = ref(0);
const percentage = ref(0);
const intervalId = ref(null);
const hasEnded = ref(false); // 🔴 جلوگیری از شروع مجدد

/* =======================
   Computed Time Parts
======================= */

const hours = computed(() =>
  Math.floor(time.value / 3600)
    .toString()
    .padStart(2, "0")
);

const minutes = computed(() =>
  Math.floor((time.value % 3600) / 60)
    .toString()
    .padStart(2, "0")
);

const seconds = computed(() =>
  Math.floor(time.value % 60)
    .toString()
    .padStart(2, "0")
);

/* =======================
   Functions
======================= */

function calculateTime() {
  const now = Date.now();
  const dateToMs = new Date(props.dateTo).getTime();
  const fromDateMs = new Date(props.fromDate).getTime();

  const diff = Math.floor((dateToMs - now) / 1000);

  time.value = diff > 0 ? diff : 0;

  const duration = dateToMs - fromDateMs;
  percentage.value =
    duration > 0
      ? Math.min(
          100,
          Math.max(0, ((duration - (dateToMs - now)) * 100) / duration)
        )
      : 0;
}

function endTimer() {
  if (intervalId.value) {
    clearInterval(intervalId.value);
    intervalId.value = null;
  }

  if (!hasEnded.value) {
    hasEnded.value = true;
    emit("onTimerEnds");
  }
}

function startTimer() {
  if (intervalId.value || hasEnded.value) return;

  intervalId.value = setInterval(() => {
    calculateTime();

    if (time.value <= 0) {
      endTimer();
    }
  }, 1000);
}

/* =======================
   Watchers
======================= */

watch(
  () => props.dateTo,
  (val) => {
    if (!val) return;

    hasEnded.value = false;
    calculateTime();

    if (time.value > 0) {
      startTimer();
    } else {
      endTimer();
    }
  },
  { immediate: true }
);

/* =======================
   Lifecycle
======================= */

onBeforeUnmount(() => {
  if (intervalId.value) {
    clearInterval(intervalId.value);
  }
});
</script>

<style scoped lang="scss">
.custom-progress {
  background-color: #eeeeee !important;
  direction: ltr !important;
  border-radius: 5px;
}
</style>
