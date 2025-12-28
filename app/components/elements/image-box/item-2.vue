<template>
  <div
    class="relative overflow-hidden"
    :style="{
      width: width,
      height: height,
      borderRadius: borderRadius,
      '--gradient-color': gradientColor,
      '--direction': direction,
    }"
  >
    <base-img :src="image" class="h-full w-full overflow-hidden" />
    <v-overlay class="overlay-gradiant" absolute opacity="0.1" light />
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the container of the img with suffix px
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the height of the continer of the img with suffix px
       */
      height: {
        type: String,
        default: "",
      },

      /**
       * the border radius of the img container
       */
      borderRadius: {
        type: String,
        default: "2.5rem",
      },

      /**
       * the url of the img
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * get the color of the overlay *only* in rgb syntax like var(--primary-rgb)
       */
      gradientColor: {
        type: String,
        default: "var(--primary-rgb)",
      },

      /**
       * the direction of the linear gradiant, can be bottom , top , ...
       */
      direction: {
        type: String,
        default: "bottom",
      },
    },
  };
</script>

<style scoped lang="scss">
  .overlay-gradiant {
    background-image: linear-gradient(
      to var(--direction),
      rgba(var(--gradient-color), 0.7),
      #ffffff90,
      #ffffff99
    );
  }
</style>
