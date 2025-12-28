<template>
  <v-dialog
    key="2"
    v-model="vModel"
    :max-width="maxWidth"
    content-class="elevation-0"
    v-bind="$attrs"
  >
    <v-card
      :img="backgroundImage"
      :loading="isLoading"
      :disabled="isLoading"
      elevation="0"
      class="rounded-16-dialog"
    >
      <v-card-title class="flex items-center p-5 pb-0">
        <base-row>
          <base-col v-if="$display.smAndUp" cols="3" />
          <base-col cols="9" sm="6" class="sm:text-center">
            <p
              :class="$display.mdAndUp ? 'text-24' : 'text-20'"
              class="expand flex items-center justify-start font-extrabold sm:justify-center"
            >
              {{ title }}</p
            >
          </base-col>
          <base-col
            cols="3"
            :class="$display.smAndUp ? 'text-left' : 'text-center'"
          >
            <base-btn v-if="!isDisabledClose" large icon @click="close">
              <nuxt-icon color="black">mdi-close</nuxt-icon>
            </base-btn>
          </base-col>
        </base-row>
      </v-card-title>
      <v-card-subtitle
        v-if="subtitle"
        class="mt-5 sm:mx-12 sm:px-12 sm:text-center"
      >
        <p class="font-black">
          {{ subtitle }}
        </p>
      </v-card-subtitle>
      <v-card-text class="mt-5 overflow-auto pb-0">
        <p class="black-text-in">
          <slot name="card-text" />
        </p>
      </v-card-text>
      <v-card-actions
        v-if="buttonTitle"
        class="flex flex-col items-center justify-center"
      >
        <p class="black-text-in">
          <slot name="top-action" />
        </p>

        <div class="my-5 flex items-center justify-center">
          <base-btn
            class="rounded-16"
            elevation="0"
            :min-height="$display.smAndDown ? '40px' : '60px'"
            :style="{ background: buttonColor }"
            :dark="isButtonDark"
            @click="$emit('clicked')"
          >
            <component
              :is="$display.smAndDown ? 'small' : 'p'"
              :class="$display.xsAndDown ? '' : ''"
            >
              {{ buttonTitle }}
            </component>
          </base-btn>
        </div>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
  import { autoModel } from "@/mixins/auto-model";

  export default {
    mixins: [autoModel()],
    props: {
      /**
       * remove close
       */
      isDisabledClose: {
        type: Boolean,
        default: false,
      },

      /**
       *card loading
       */
      isLoading: {
        type: Boolean,
        default: false,
      },

      /**
       *color or gradient for button
       */
      buttonColor: {
        type: String,
        default: "",
      },

      /**
       * if is true the text of button will be white
       */
      isButtonDark: {
        type: Boolean,
        default: false,
      },

      /**
       * title for button
       */
      buttonTitle: {
        type: [String, null],
        default: null,
      },

      /**
       * title for Dialog
       */
      title: {
        type: String,
        default: "جزئیات",
      },

      /**
       * subtitle for Dialog
       */
      subtitle: {
        type: [String, null],
        default: null,
      },

      /**
       * image for background can be url or local
       */
      backgroundImage: {
        type: String,
        default: "",
      },

      /**
       * max width for dialog
       */
      maxWidth: {
        type: String,
        default: "950px",
      },
    },

    emits: ["clicked"],

    methods: {
      close() {
        this.vModel = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .subtitle {
    color: #828282;
  }
  .black-text-in {
    color: #000000;
  }
</style>
