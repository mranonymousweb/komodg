<template>
  <v-card
    elevation="0"
    :color="index === 1 || index === 2 ? '#FCFCFC' : '#F8F8F8'"
    class="expand my-auto"
  >
    <base-row
      no-gutters
      class="sm:items-right flex-1 flex-col items-center justify-center p-5 pl-5 lg:p-12"
    >
      <base-col cols="3" class="m-2">
        <base-img :src="image" width="80%" height="80%" />
      </base-col>
      <base-col lg="8" cols="12" class="my-2">
        <p class="secondary-text text-center text-20 font-bold md:text-right">
          {{ title }}
        </p>
      </base-col>
      <base-col cols="12">
        <div
          class="dark-gray-text two-leading-text text-center text-14 leading-24 md:text-right"
          v-html="desc"
        />
      </base-col>
      <base-col cols="12">
        <base-btn block color="primary" text> ادامه مطلب </base-btn>
      </base-col>
    </base-row>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * number of the card color
       */
      index: {
        type: Number,
        default: null,
      },

      /**
       * the title of the item
       */
      title: {
        type: String,
        default: "",
      },

      /**
       * the desc of the item
       */
      desc: {
        type: String,
        default: "",
      },

      /**
       * the url of the image item
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },
    },
  };
</script>
