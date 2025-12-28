<template>
  <base-dialog
    v-model="vModel"
    class="rounded-12"
    max-width="700px"
    contentClass="!rounded-12 m-0 !max-w-[800px]"
  >
    <base-card width="100%" class="m-0 rounded-12">
      <base-card-title class="rounded-12">
        <b v-if="title" class="text-20 font-bold text-dark-gray">
          تصاویر {{ title }}
        </b>
        <base-btn
          elevation="0"
          variant="text"
          class="mr-auto text-black"
          @click="vModel = false"
        >
          <nuxt-icon name="mdi-close" size="30" />
        </base-btn>
      </base-card-title>
      <base-card-text class="rounded-12">
        <base-img-slider v-if="vModel" :gallery="gallery" :index="index" />
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  defineProps({
    /**
     * gallery is url of image for dialog
     */
    gallery: {
      type: Array,
      default: () => [],
    },

    /**
     * title of dialog in above thi image
     */
    title: {
      type: String,
      default: null,
    },

    /**
     * set index to show the image that was clicked
     */
    index: {
      type: Number,
      default: 0,
    },
  });
</script>
