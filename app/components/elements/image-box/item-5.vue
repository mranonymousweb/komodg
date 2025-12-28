<template>
  <v-card
    class="cursor-pointer overflow-hidden rounded-16"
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
      </span>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**the position of the text which can be top,bottom and center */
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
