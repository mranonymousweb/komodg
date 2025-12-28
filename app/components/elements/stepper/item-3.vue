<template>
  <div
    v-if="loading"
    class="mb-2 flex w-full flex-1 flex-grow items-center justify-center"
  >
    <!-- آیکون و نام هر مرحله -->
    <div class="flex flex-col items-center justify-center">
      <div class="text-center">
        <v-skeleton-loader type="avatar" width="66px" height="66px" />
      </div>
      <div class="mt-2 text-center">
        <v-skeleton-loader type="text" width="80%" height="20px" />
      </div>
    </div>
  </div>
  <div v-else>
    <!-- آیکون و نام هر مرحله -->
    <base-row>
      <base-col cols="4" class="pl-0 pr-4">
        <v-progress-circular
          :model-value="value"
          color="var(--primary)"
          :size="66"
          :width="8"
        >
          {{ currentStep }}
          از {{ totalSteps }}
        </v-progress-circular>
      </base-col>
      <base-col cols="8" class="flex flex-col justify-center px-0">
        <p :class="customTitleClass">
          {{ currentStepTitle }}
        </p>
        <p :class="customNextStepClass"> بعدی: {{ nextStepTitle }} </p>
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * which step should be active
       */
      currentStep: {
        type: Number,
        required: true,
      },

      /**
       * the total and available steps
       */
      totalSteps: {
        type: Number,
        required: true,
      },

      /**
       * the title of the current step
       */
      currentStepTitle: {
        type: String,
        default: "انتخاب نوع و امکانات سایت",
      },

      /**
       * the value of the current step
       */
      value: {
        type: Number,
        default: 20,
      },

      /**
       * the title of the next step
       */
      nextStepTitle: {
        type: String,
        default: "استعلام قیمت",
      },

      /**
       * the class of the title of the current step
       */
      customTitleClass: {
        type: String,
        default: "font-extrabold text-16 text-primary",
      } /**
       * the class of the title of the next step
       */,

      customNextStepClass: {
        type: String,
        default: "font-bold text-12 text-primary",
      },

      /**
       * skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>
