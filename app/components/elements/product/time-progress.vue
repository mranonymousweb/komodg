<template>
  <div
    class="mt-1"
    :style="dateTo && fromDate ? 'opacity : 1 ;' : 'opacity : 0;'"
  >
    <div class="justify-space-between flex">
      <p class="text-left" :class="textColor">
        زمان باقی مانده تا پایان تخفیف محصول
      </p>
      <p v-if="time > 0" class="text-left" :class="textColor">
        <span v-if="days !== 0">{{ days }} روز و </span>
        {{ hours }}:{{ minutes }}:{{ seconds }}
      </p>
      <p v-else class="text-left" :class="textColor"> پایان یافته </p>
    </div>

    <v-progress-linear
      :value="percentage"
      :color="color"
      background-color="var(--light-gray)"
      reverse
      height="5"
      class="custom-progress"
    />
  </div>
</template>

<script>
  export default {
    props: {
      /**
       *The date of the last day
       */
      dateTo: {
        type: String,
        default: "",
      },

      /**
       *The date of the first day
       */
      fromDate: {
        type: String,
        default: "",
      },

      /**background color line*/
      color: {
        type: String,
        default: "var(--light-red)",
      },

      /** text color*/
      textColor: {
        type: String,
        default: "var(--light-red)",
      },
    },

    emits: ["onTimerEnds"],

    data() {
      return {
        percentage: "",
        time: null,
        intervalId: null,
      };
    },

    computed: {
      days() {
        return Math.floor(this.time / (3600 * 24));
      },

      hours() {
        return Math.floor((this.time / 3600) % 24)
          .toString()
          .padStart(2, "0");
      },

      minutes() {
        return Math.floor((this.time % 3600) / 60)
          .toString()
          .padStart(2, "0");
      },

      seconds() {
        return Math.floor(this.time % 60)
          .toString()
          .padStart(2, "0");
      },
    },

    watch: {
      dateTo: {
        handler() {
          if (this.dateTo) {
            this.calculateTime();
            this.startTimer();
          }
        },

        immediate: true,
      },
    },

    beforeUnmount() {
      this.endTimer();
    },

    methods: {
      startTimer() {
        if (this.intervalId) this.endTimer();
        this.intervalId = setInterval(() => {
          this.calculateTime();
          if (this.time < 1) this.endTimer();
        }, 1000);
      },

      endTimer() {
        clearInterval(this.intervalId);
        this.$emit("onTimerEnds");
      },

      calculateTime() {
        const now = new Date().getTime();
        this.time = (new Date(this.dateTo) - now) / 1000;
        const duration =
          new Date(this.dateTo).getTime() - new Date(this.fromDate).getTime();

        this.percentage =
          ((duration - (new Date(this.dateTo).getTime() - now)) * 100) /
          duration;
      },
    },
  };
</script>

<style scoped lang="scss">
  .custom-progress {
    background-color: #eeeeee !important;
    direction: ltr !important;
    border-radius: 5px;
  }
</style>
