<template>
  <base-swiper
    :sizes="sizes"
    :items="banners"
    :spaceBetween="0"
    :hasPagination="$display.mdAndUp ? true : false"
    :autoPlayDelay="5000"
    :showImage="true"
    hasNavigateBackground
    class="swiper-1"
  >
    <template #default="{ item }">
      <elements-image-box-item-39
        :text="item?.title"
        :imgSrc="item?.image"
        :desc="item.desc"
        :link="item?.url"
        class="mb-6 sm:mb-8"
      />
    </template>
  </base-swiper>
</template>

<script setup>
  defineProps({
    banners: {
      type: Array,
      default: () => [],
    },
    sizes: {
      type: Array,
      default: () => [],
    },
  });
</script>

<style lang="scss">
  .swiper-1 .swiper-slide {
    width: 100% !important;
  }
</style>
