<template>
  <div>
    <div class="flex justify-center">
      <base-img
        :src="icon"
        :width="imgWidth"
        :max-width="maxWidthImg ? maxWidthImg : $display.xs ? '60px' : '95px'"
        class="rounded-16"
      />
    </div>
    <div v-if="title" class="pt-4 text-center sm:pt-5">
      <span class="text-12 leading-18 text-dark-gray sm:text-16 sm:leading-24">
        {{ title }}
      </span>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title for img in above the img
       */
      title: {
        type: String,
        default: null,
      },

      /**
       * img address
       */
      icon: {
        type: String,
        required: true,
      },

      /**
       * max width for image
       */
      imgWidth: {
        type: String,
        default: null,
      },

      /**
       * max width for image
       */
      maxWidthImg: {
        type: String,
        default: null,
      },
    },
  };
</script>
