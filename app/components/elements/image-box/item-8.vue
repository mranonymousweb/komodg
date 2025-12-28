<template>
  <v-hover>
    <template #default="{ hover }">
      <v-card
        class="cursor-pointer overflow-hidden rounded-8"
        :width="width"
        :height="height"
        min-width="200px"
        elevation="0"
        :to="link"
      >
        <v-card-text
          class="white-text custom-bg m-0 flex justify-start p-3"
          :class="
            position === 'center'
              ? 'items-center'
              : position === 'top'
                ? 'items-start'
                : 'items-end'
          "
          :style="{
            '--bg-image': `url(${image})`,
          }"
        >
          <span>
            <h3 class="text-18">{{ title }} </h3>
            <p class="text-13">
              {{ subtitle }}
            </p>
            <base-btn
              :dark="btnIsDark"
              :color="btnColor"
              :width="btnWidth"
              :class="btnClass"
              elevation="0"
            >
              {{ btnTitle }}
            </base-btn>
          </span>
        </v-card-text>
        <v-fade-transition>
          <v-overlay v-if="hover" absolute color="black" opacity="0.25" />
        </v-fade-transition>
      </v-card>
    </template>
  </v-hover>
</template>

<script>
  export default {
    props: {
      /**
       *  the position of the text which can be top,bottom and center
       */
      position: {
        type: String,
        default: "top",
      },

      /**
       * the background image of the card
       */
      image: {
        type: String,
        required: true,
      },

      /**
       * the title of the card
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the subtitle of the card
       */
      subtitle: {
        type: String,
        required: true,
      },

      /**
       * the width of the card
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the link of the card when clicked
       */
      link: {
        type: String,
        default: "/blog",
      },

      /**
       * the height of the card
       */
      height: {
        type: String,
        default: "",
      },

      /** is the button dark or not*/
      btnIsDark: {
        type: Boolean,
        default: true,
      },

      /** the color of the button*/
      btnColor: {
        type: String,
        default: "#393939",
      },

      /**
       *  the width of the button
       */
      btnWidth: {
        type: String,
        default: "128px",
      },

      /**
       * class for button
       */
      btnClass: {
        type: String,
        default: "rounded-pill",
      },

      /** title of the button */
      btnTitle: {
        type: String,
        default: "خرید",
      },
    },
  };
</script>

<style scoped lang="scss">
  .custom-bg {
    height: 100%;
    width: 100%;
    background-image: var(--bg-image);
    background-repeat: no-repeat;
    background-size: cover;
  }
</style>
