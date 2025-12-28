<template>
  <v-card class="box-shadow-card rounded-xl" width="99%" :class="shadowCard">
    <v-card-text class="p-2">
      <iframe
        :src="src"
        width="100%"
        height="500"
        allowfullscreen=""
        loading="lazy"
        class="flex items-center justify-center rounded-xl border-0"
        referrerpolicy="no-referrer-when-downgrade"
      />
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the img
       */
      src: {
        type: String,
        required: true,
      },

      /**
       * class for show card
       */
      shadowCard: {
        type: String,
        default: "box-shadow-card",
      },
    },
  };
</script>

<style scoped lang="scss">
  .box-shadow-card {
    box-shadow: 0 10px 25px #2077f22a !important;
  }
</style>
