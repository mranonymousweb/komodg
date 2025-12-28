<template>
  <base-row>
    <base-col
      v-if="isBackEnabled"
      cols="12"
      sm="6"
      md="4"
      lg="3"
      class="text-center md:text-right"
    >
      <base-btn
        block
        class="btn-shadow rounded-16 px-5"
        :style="{ background: backColor }"
        x-large
        :dark="isLoading ? false : isDark"
        :disabled="isLoading"
        @click="onBackClick"
      >
        {{ backTitle }}
      </base-btn>
    </base-col>
    <base-col cols="12" sm="6" md="4" lg="3" class="text-center sm:text-left">
      <base-btn
        block
        class="custom-gradient_forward-right-left btn-shadow rounded-16 px-5"
        :style="{ background: forwardColor }"
        x-large
        :dark="isDark"
        :loading="isLoading"
        @click="$emit('forward')"
      >
        {{ forwardTitle }}
      </base-btn>
    </base-col>
  </base-row>
</template>

<script>
  /**
   * Button component for user interactions.
   *
   * @component
   */
  export default {
    inject: ["onBackClick"],
    props: {
      /**
       * color of back button
       */
      backColor: {
        type: String,
        default: "black",
      },

      /**
       * color of forward button
       */
      forwardColor: {
        type: String,
        default: "black",
      },

      /**
       * title of back button
       */
      backTitle: {
        type: String,
        default: "بازگشت",
      },

      /**
       * title of forward button
       */
      forwardTitle: {
        type: String,
        default: "انتخاب خدمت",
      },

      /**
       * title of buttons light or dark
       */
      isDark: {
        type: Boolean,
        default: true,
      },

      /**
       * need back button or not
       */
      isBackEnabled: {
        type: Boolean,
        default: true,
      },

      /**
       * loading of the element
       */
      isLoading: {
        type: Boolean,
        default: false,
      },
    },

    emits: [
      /**
       * forward button event
       */
      "forward",
    ],
  };
</script>
