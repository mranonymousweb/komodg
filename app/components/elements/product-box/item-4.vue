<template>
  <v-card elevation="0" :to="route">
    <v-card-text class="flex items-center justify-center px-0">
      <div class="expand container rounded-10">
        <base-img
          class="mt-n16 mx-auto"
          :src="image"
          width="192px"
          :aspect-ration="1 / 1"
          height="192px"
        />

        <p class="pt-3 text-center text-16 font-black text-primary">
          {{ title }}
        </p>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the title in element
       */
      title: {
        type: String,
        default: "کاغذ خورد کن صنعتی",
      },

      /**
       * the url for image
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * when click on card route change to it
       */
      route: {
        type: String,
        default: "/",
      },
    },
  };
</script>

<style scoped lang="scss">
  .container {
    background-color: #ffe6e7;
    height: 201px;
  }
</style>
