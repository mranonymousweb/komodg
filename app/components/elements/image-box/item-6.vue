<template>
  <div class="flex flex-col items-center justify-center text-center">
    <base-img
      :width="width"
      :src="image"
      class="mb-3"
      :height="width"
      contain
    />
    <h3
      class="text-no-wrap my-0 py-0"
      :style="$display.smAndDown ? 'font-size: 0.7rem ' : 'font-size: 0.9rem'"
    >
      {{ title }}
    </h3>
    <p
      class="dark-gray-text text-no-wrap my-0 py-0"
      :class="$display.smAndDown ? 'text-9' : 'text-12'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * the image of the box
       */
      image: {
        type: String,
        required: true,
      },

      /**
       * the title of the box
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the subtitle of the box
       */
      subtitle: {
        type: String,
        required: true,
      },

      /**
       * the width of the image
       */
      width: {
        type: String,
        default: "",
      },
    },
  };
</script>
