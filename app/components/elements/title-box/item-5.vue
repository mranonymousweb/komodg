<template>
  <div v-if="loading" class="my-2 flex items-center">
    <base-skeleton width="50%" height="2px" />
    <base-skeleton width="80%" height="2px" />
  </div>
  <div
    v-else
    class="flex w-full flex-col items-center justify-start gap-2 md:flex-row"
  >
    <!-- <nuxt-icon v-if="src?.includes('mdi')" small :name="src" /> -->

    <base-img
      :src="src"
      max-height="40px"
      max-width="50px"
      width="20px"
      height="20px"
    />
    <div>
      <div
        class="text-12 text-dark-gray sm:text-16 md:font-bold"
        v-html="title"
      />
      <div v-if="desc">
        <a v-if="link" :href="link" target="_blank">
          <div class="text-12 text-light-red sm:text-14" v-html="desc" />
        </a>
        <div v-else class="text-12 sm:text-14" v-html="desc" />
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the image card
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

      /**  the description of the card */
      desc: {
        type: String,
        default: "",
      },

      /**
       * Description link
       */
      link: {
        type: [String, null],
        default: null,
      },

      /** skeleton loader*/
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>
