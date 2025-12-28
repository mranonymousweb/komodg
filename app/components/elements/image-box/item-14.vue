<template>
  <v-card elevation="0" class="m-1 rounded-16" :width="width">
    <v-card-text class="flex items-center justify-start">
      <span>
        <base-img :src="image" width="40px" />
      </span>
      <span class="mr-4 flex flex-col">
        <p class="gray-text text-no-wrap mb-1 text-14 font-bold">{{ title }}</p>
        <p class="black-text text-12">
          <b class="text-16">{{
            title === "مبلغ کل سفارشات"
              ? new Intl.NumberFormat().format(number)
              : number
          }}</b>
          {{ title === "مبلغ کل سفارشات" ? "تومان" : "عدد" }}
        </p>
      </span>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the img
       */
      image: {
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
       * the title of the card
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the number of the item
       */
      number: {
        type: String,
        default: "0",
      },
    },
  };
</script>
