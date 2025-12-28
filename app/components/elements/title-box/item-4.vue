<template>
  <div>
    <div class="p-4">
      <div>
        <nuxt-icon
          v-if="stepImage?.includes('mdi')"
          size="20"
          dark
          color="white"
          class="mx-auto"
        >
          {{ stepImage }}
        </nuxt-icon>

        <base-img
          v-else
          class="mx-auto"
          :src="stepImage"
          contain
          :aspect-ratio="1 / 1"
          :width="width"
          :height="height"
        />
      </div>
      <p :class="classTitle" class="mt-2 text-center text-12">
        {{ title }}
      </p>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the image
       */
      width: {
        type: String,
        default: "40%",
      },

      /***
       * the height of the image
       */
      height: {
        type: String,
        default: "40%",
      },

      /**
       * the title of the card
       */
      title: {
        type: String,
        default: "",
      },

      /**
       * the url of the image card
       */
      stepImage: {
        type: String,
        default: "/img/default.jpg",
      },
    },
  };
</script>
