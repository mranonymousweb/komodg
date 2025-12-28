<template>
  <v-skeleton-loader v-if="loading" type="card" width="100%" height="100%" />
  <v-card v-else class="shadow-product-card w-full cursor-pointer rounded-24">
    <base-img cover :aspect-ratio="1 / 1" :src="src" />

    <p class="w-full py-6 text-center"> {{ title }}</p>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the url for image
       */
      src: {
        type: String,
        default: "",
      },

      /**
       * the title of the card
       */
      title: {
        type: String,
        default: "",
      },

      /**
       * boolean for skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .shadow-product-card {
    box-shadow: 0px -1px 10px 0px #00000040 !important;
  }
</style>
