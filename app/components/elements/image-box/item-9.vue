<template>
  <v-tooltip bottom>
    <template #activator="{ props }">
      <nuxt-link :to="loading ? '' : `products?brand=${slug}`" class="expand">
        <div class="logo-set-dark" v-bind="props">
          <base-img
            :width="width"
            :height="height"
            :src="image"
            :aspect-ratio="1 / 1"
            :loading="loading"
            class="logo-set cursor-pointer"
            contain
          />
        </div>
      </nuxt-link>
    </template>
    <span>{{ name }}</span>
  </v-tooltip>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the img
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the height of the img with suffix px
       */
      height: {
        type: String,
        default: "80px",
      },

      /**
       * the width  of the img with suffix px
       */
      width: {
        type: String,
        default: "111px",
      },

      /**
       * the name of brand
       */
      name: {
        type: String,
        default: "بدون عنوان",
      },

      /**
       * the slug link of the card when clicked
       */
      slug: {
        type: String,
        default: "",
      },

      /**
       * skeleton loader card
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  $grey: var(--primary);
  $transition: all 0.3s ease-in-out;

  .logo-set-dark {
    position: relative;
    opacity: 0.4;
  }
  .logo-set-dark:hover {
    opacity: 0.8;
  }

  .logo-set-dark .logo-set {
    border: 1px solid var(--gray);
    transition:
      filter 0.3s,
      border-color 0.3s;
  }

  .logo-set-dark:hover .logo-set {
    filter: brightness(100%);
    border-color: transparent;
  }

  .logo-set-dark:hover .logo-set:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-position:
      bottom left,
      top left,
      top left,
      top right;
    background-size:
      100% 16px,
      100% 16px,
      16px 100%,
      16px 100%;
    background-repeat: no-repeat;

    transition: $transition;

    background-image:
      linear-gradient(
        to right,
        $grey 1px,
        transparent 1px,
        transparent calc(100% - 1px),
        $grey calc(100% - 1px)
      ),
      linear-gradient(
        to right,
        $grey 1px,
        transparent 1px,
        transparent calc(100% - 1px),
        $grey calc(100% - 1px)
      ),
      linear-gradient(
        to bottom,
        $grey 1px,
        transparent 1px,
        transparent calc(100% - 1px),
        $grey calc(100% - 1px)
      ),
      linear-gradient(
        to bottom,
        $grey 1px,
        transparent 1px,
        transparent calc(100% - 1px),
        $grey calc(100% - 1px)
      );
  }
</style>
