<template>
  <div v-if="loading" class="h-full w-full animate-pulse rounded-16 bg-white" />
  <div v-else class="overflow-hidden rounded-16 shadow-md">
    <base-img
      class="rounded-16 bg-gray-500"
      :src="src"
      contain
      :width="width"
      :height="height"
    />

    <div class="px-3 pb-6 md:pb-16">
      <p class="mt-4 text-20 font-bold text-dark-gray">{{ title }}</p>
      <span class="mt-1 block text-14 font-semibold text-gray-600">{{
        subtitle
      }}</span>
      <p class="mt-6 text-16 text-dark-gray">{{ desc }}</p>
    </div>
  </div>
</template>

<script setup>
  import { defineProps } from "vue";

  defineProps({
    /**
     * title of the card
     */
    title: {
      type: String,
      default: "عنوان مقاله",
    },

    /**
     * subtitle of the card
     */
    subtitle: {
      type: String,
      default: "دسته بندی مقاله",
    },

    /**
     * description of the card
     */
    desc: {
      type: String,
      default: `لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. چاپگرها و متون مورد نیاز و کاربردهای متنوع با ...`,
    },

    /**
     * url of the image card
     */
    src: {
      type: String,
      default: "",
    },

    /**
     * loading of skeleton
     */
    loading: {
      type: Boolean,
      default: false,
    },

    /**
     * width of image
     */
    width: {
      type: String,
      default: "100%",
    },

    /**
     * height of image
     */
    height: {
      type: String,
      default: "100%",
    },
  });
</script>

<style scoped lang="scss"></style>
