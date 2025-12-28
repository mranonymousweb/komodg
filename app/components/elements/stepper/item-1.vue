<template>
  <div class="w-full overflow-hidden">
    <v-tabs
      center-active
      :show-arrows="$display.mdAndDown"
      color="transparent"
      class="stepper-tabs height-auto mb-2 lg:mr-16"
    >
      <v-tabs-slider color="transparent" />
      <v-tab
        v-for="(item, index) in stepTitles"
        :key="index"
        :id="'tab' + index"
        class="horizontal mt-12 block md:mt-1"
        :ripple="false"
        :class="[step > index + 1 && 'completed']"
        color="transparent"
        :style="`--success-color: ${successColor}; --default-color: ${defaultColor}`"
        :href="'#tab-' + index"
      >
        <div class="step-size flex flex-col items-center justify-center">
          <div
            class="step-container"
            :style="{ background: backgroundDetection(item, index) }"
          >
            <template v-if="stepIcons.length - 1 >= index">
              <nuxt-icon
                v-if="stepIcons[index]?.includes('mdi')"
                size="35"
                dark
                color="white"
              >
                {{ stepIcons[index] }}
              </nuxt-icon>

              <base-img
                v-else
                :src="stepIcons[index]"
                max-width="35px"
                max-height="35px"
              />
            </template>
          </div>
          <div
            class="mt-2 text-center"
            :style="{ color: colorDetection(item, index) }"
          >
            <h3 class="text-center">
              {{ stepTitles[index] }}
            </h3>
          </div>
        </div>
      </v-tab>
    </v-tabs>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * witch step should be active
       */
      step: {
        type: Number,
        required: true,
      },

      /**
       * it is a array of string witch show under each sept
       */
      stepTitles: {
        type: Array,
        required: true,
      },

      /**
       * it is a array of string witch show icon of each sept icon with mdi also url &  local can send  with required
       */
      stepIcons: {
        type: Array,
        default() {
          return ["mdi-shield-sun-outline"];
        },
      },

      /**
       * color of active step css or color
       */
      activeBackground: {
        type: String,
        default: "#1F77F2",
      },

      /**
       * color of success step css or color
       */
      successBackground: {
        type: String,
        default: "#35E1A8",
      },

      /**
       * color of default step css or color
       */
      defaultBackground: {
        type: String,
        default: "#CBCBCB",
      },

      /**
       * text color of active step
       */
      activeColor: {
        type: String,
        default: "#1F77F2",
      },

      /**
       * text color of success step
       */
      successColor: {
        type: String,
        default: "#35E1A8",
      },

      /**
       * text color of default step
       */
      defaultColor: {
        type: String,
        default: "#CBCBCB",
      },
    },

    data() {
      return {};
    },

    watch: {
      step: {
        handler() {
          this.$nextTick(() => {
            document.getElementById(["tab" + (this.step - 1)])?.click();
          });
        },

        immediate: true,
      },
    },

    mounted() {},

    methods: {
      typeDetection(item, i) {
        return this.step == i + 1
          ? "active"
          : this.step > i + 1
            ? "success"
            : i == this.stepTitles.length - 1
              ? "last"
              : "default";
      },

      colorDetection(item, i) {
        return this.typeDetection(item, i) == "active"
          ? this.activeColor
          : this.typeDetection(item, i) == "success"
            ? this.successColor
            : this.defaultColor;
      },

      backgroundDetection(item, i) {
        return this.typeDetection(item, i) == "active"
          ? this.activeBackground
          : this.typeDetection(item, i) == "success"
            ? this.successBackground
            : this.defaultBackground;
      },
    },
  };
</script>

<style lang="scss">
  .stepper-tabs.theme--light.v-tabs > .v-tabs-bar {
    background-color: unset !important;
  }
  .stepper-tabs .v-slide-group__next.v-slide-group__prev {
    min-width: 15px;
  }
  .stepper-tabs .v-tab {
    padding: 0 !important;
    justify-content: space-around !important;
  }
</style>

<style lang="scss" scoped>
  .step {
    &-size {
      width: 10rem;
      height: 10rem;
    }
    &-container {
      background: #e7e7e7;
      display: flex;
      justify-content: center;
      align-content: center;
      align-items: center;
      width: 5rem;
      height: 5rem;
      border-radius: 1.7rem;
    }
  }

  .horizontal {
    z-index: 22;
    width: 100%;
    margin-left: 3rem;
    cursor: auto;
  }

  .horizontal:not(:last-child):after {
    border-top: 10px dotted var(--default-color);

    content: "";
    position: relative;
    display: inline-block;
    width: 60%;
    bottom: 6.5rem;
    right: 10%;
    margin-right: 7.7rem;
    z-index: 0;
    order: -1;
    rotate: none;
  }

  .horizontal.completed::after {
    border-top: 10px dotted var(--success-color);
  }

  .height-auto {
    height: auto !important;
  }
</style>
