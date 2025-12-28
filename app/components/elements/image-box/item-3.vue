<template>
  <div
    class="flex items-end justify-center overflow-hidden pt-8"
    :style="{
      width: `${width}`,
      height: `${height}`,
      borderRadius: `${borderRadius}`,
      backgroundColor: `${bgColor}`,
    }"
  >
    <base-img :src="image" width="100%" contain />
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
       * the height of the container of the img with suffix px
       */
      height: {
        type: String,
        default: "",
      },

      /**
       * the background color of the img container
       */
      bgColor: {
        type: String,
        default: "var(--primary)",
      },

      /**
       * the border radius of the img container
       */
      borderRadius: {
        type: String,
        default: "2rem",
      },

      /**
       * the url of the img
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },
    },
  };
</script>
