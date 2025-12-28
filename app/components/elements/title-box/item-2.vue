<template>
  <v-skeleton-loader
    v-if="loading"
    class="rounded-xl"
    :width="width"
    height="100%"
  />
  <v-hover v-else>
    <template #default="{ hover }">
      <base-img
        class="flex items-center justify-center rounded-xl"
        :width="width"
        :height="height"
        :src="cover"
      >
        <v-overlay
          absolute
          :style="{ backgroundImage: overlayColor }"
          :opacity="hover ? 0.4 : 0.2"
          class="overlayColor flex flex-col items-center justify-center"
        >
          <div class="flex items-center justify-center text-center">
            <h3 class="header-s">{{ title }}</h3>
          </div>
        </v-overlay>
      </base-img>
    </template>
  </v-hover>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the image
       */
      width: {
        type: String,
        default: "100%",
      },

      /**
       *  the height of the image
       */
      height: {
        type: String,
        default: "50%",
      },

      /**
       *  Text on the image
       */
      title: {
        type: String,
        default: "انواع بیماری ها",
      },

      /**
       *  The color of the cover on the image
       */
      overlayColor: {
        type: String,
        default:
          "linear-gradient(to left, rgba(0, 174, 255, 0.550), rgba(0, 218, 238, 0.550))",
      },

      /**
       * skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },

      /**
       * the url of the img
       */
      cover: {
        type: String,
        default: "/img/default.jpg",
      },
    },
  };
</script>
