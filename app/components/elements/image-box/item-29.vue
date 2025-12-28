<template>
  <div
    class="image-box-29 z-1 space-y-4 rounded-12 bg-[#EDEFFA] px-8 py-4 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"
  >
    <div>
      <div class="flex gap-4">
        <base-img
          :aspect-ratio="imgAspectRatio"
          :src="img"
          :width="imgWidth"
          :height="imgHeight"
          class="overflow-hidden !rounded-8"
        />
        <span class="text-start text-14/21 font-bold text-dark-gray">
          {{ title }}
        </span>
      </div>
    </div>
    <div class="flex justify-between text-14/21 text-dark-gray">
      <div class="flex w-fit items-center justify-center gap-1">
        <span class="size-[14px] rounded-[4px]" :class="colorClass" />
        <span>{{ color }}</span>
      </div>
      <div class="w-fit">{{ guarantee }}</div>
      <div class="flex w-fit justify-between gap-1">
        <nuxt-icon name="base:price-page-coin" class="text-15 text-dark-gray" />
        <span>{{ priceFormatted }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const props = defineProps({
    /**
     *
     */
    img: {
      type: String,
      default: "",
    },

    /**
     *
     */
    title: {
      type: String,
      default: "",
    },
    /**
     *
     */
    imgWidth: {
      type: String,
      default: "51px",
    },
    /**
     *
     */
    imgHeight: {
      type: String,
      default: "66px",
    },
    /**
     *
     */
    imgAspectRatio: {
      type: Number,
      default: 51 / 66,
    },
    /**
     *
     */
    color: {
      type: String,
      default: "",
    },
    /**
     *
     */
    colorClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    price: {
      type: Number,
      default: 0,
    },
    /**
     *
     */
    guarantee: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const priceFormatted = computed(() => `${formatNumber(props.price)} تومان`);

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
