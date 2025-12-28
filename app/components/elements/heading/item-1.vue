<template>
  <v-card class="rounded-16 px-0" elevation="0" :style="{ width: width }">
    <v-card-text class="px-2 py-0">
      <span
        v-if="backIcon || image"
        class="custom-img-pos"
        :style="$display.xs ? 'right: 2%' : 'right: 2.5%'"
      >
        <base-btn v-if="backIcon" icon @click="backBtn">
          <nuxt-icon class="mr-n3">mdi-chevron-right</nuxt-icon>
        </base-btn>
        <base-img v-else :width="$display.xs ? '15px' : '20px'" :src="image" />
      </span>
      <div class="justify-space-between flex items-center">
        <h3 :class="titleClass">
          {{ title }}
        </h3>

        <nuxt-link v-if="hasBtn" :to="btnLink">
          <span
            class="medium-gray-text flex cursor-pointer items-center justify-end text-10 sm:text-14"
          >
            <p class="mx-0 px-0"> {{ btnText }} </p>
          </span>
        </nuxt-link>
      </div>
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
        default: "",
      },

      /**
       * the width of the card
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * shows the existence of the btn , if declared , shows the btn
       */
      hasBtn: {
        type: Boolean,
        default: false,
      },

      /**
       * the title of the btn
       */
      btnText: {
        type: String,
        default: "محصولات بیشتر",
      },

      /**
       * the title of the heading
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * titleClass class for title
       */
      titleClass: {
        type: String,
        default: "black-text sm:text-19 text-14 font-bold",
      },

      /**
       * shows the existence of the back btn
       */
      backIcon: {
        type: Boolean,
        default: false,
      },

      /**
       * the link of the  btn
       */
      btnLink: {
        type: String,
        default: "/products",
      },
    },

    emits: ["goBack"],

    methods: {
      backBtn() {
        if (this.$route.path !== "/dashboard") this.$router.go(-1);
        this.$emit("goBack");
      },
    },
  };
</script>

<style scoped lang="scss">
  .custom-img-pos {
    position: absolute;

    top: 50%;
    transform: translateY(-50%);
  }
</style>
