<template>
  <div class="flex w-full items-center justify-center px-4 sm:px-10">
    <base-img
      src="/svg/monitor.png"
      :aspect-ratio="328 / 275"
      fillContent
      class="z-bg relative w-full overflow-hidden bg-contain bg-no-repeat"
    >
      <div
        class="!absolute bottom-[35%] left-0 right-0 top-[2%] overflow-hidden rounded-8 md:bottom-10 md:bottom-[35%] md:left-[1%] md:right-[1%]"
      >
        <base-swiper
          :sizes="imageCrmSize"
          :spaceBetween="$display.smAndDown ? 16 : 20"
          :items="items"
          :hasPagination="true"
          class="!ml-0 md:!pb-10"
        >
          <template #default="{ item }">
            <div
              class="image-cover group relative m-auto w-full overflow-hidden px-3 py-2"
            >
              <div
                class="w-full transition-transform duration-[5s] ease-in-out group-hover:-translate-y-[15%]"
              >
                <base-img
                  :src="item"
                  cover
                  class="absolute !h-auto !w-full overflow-hidden rounded-8"
                />
              </div>
            </div>
          </template>
        </base-swiper>
      </div>
    </base-img>
  </div>
</template>

<script setup>
  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
  });

  const imageCrmSize = ref({
    xs: "1",
    sm: "1",
    md: "1",
    lg: "1",
    xl: "1",
  });
</script>
