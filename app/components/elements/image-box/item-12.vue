<template>
  <nuxt-link :to="loading ? '' : `products?category=${slug}`">
    <div class="flex cursor-pointer flex-col items-center justify-center">
      <v-card
        elevation="0"
        class="card-details flex items-center justify-center p-2"
        :color="backgroundColor"
        :width="cardWidth"
        :height="cardHeight"
        :class="[cardRadius, { 'active-card': selected }]"
      >
        <base-img
          :src="photo"
          background-color="transparent"
          class="image-details expand"
          contain
        />
      </v-card>
      <span
        v-if="!loading"
        class="one-leading-text mt-4 font-bold"
        :class="[titleSize, { 'active-text': selected }]"
      >
        {{ title }}
      </span>
      <v-skeleton-loader v-else type="text" width="50%" class="mt-4" />
    </div>
  </nuxt-link>
</template>

<script>
  export default {
    props: {
      /**
       * background of card
       */
      backgroundColor: {
        type: String,
        default: "#EEF6FF",
      },

      /**
       * width of the card
       */
      cardWidth: {
        type: String,
        default: "86.48px",
      },

      /**
       * height of the card
       */
      cardHeight: {
        type: String,
        default: "86.48px",
      },

      /**
       * title will be appear under card
       */
      title: {
        type: String,
        default: "",
      },

      /**
       *  the slug link of the card when clicked
       */
      slug: {
        type: String,
        default: "",
      },

      /**
       * font size of card
       */
      titleSize: {
        type: String,
        default: "text-14",
      },

      /**
       * rounded of card
       */
      cardRadius: {
        type: String,
        default: "rounded-xxl",
      },

      /**
       * photo of card
       */
      photo: {
        type: String,
        default: "/img/logo.png",
      },

      /**
       * when it is true border: 1px solid blue and blue text
       */
      selected: {
        type: Boolean,
        default: false,
      },

      /**
       *skeleton loader card
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style lang="scss" scoped>
  .card-details {
    rotate: 45deg;
  }
  .image-details {
    rotate: -45deg;
    color: transparent;
    background-color: transparent;
  }
  .active {
    &-card {
      border: 1px solid #0055b1 !important;
    }
    &-text {
      color: #0055b1 !important;
    }
  }
</style>
