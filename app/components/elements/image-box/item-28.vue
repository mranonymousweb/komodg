<template>
  <div
    class="image-box-28 relative"
    @mouseenter="isShow = true"
    @mouseleave="isShow = false"
  >
    <div
      class="flex items-center justify-between gap-3 rounded-12 border-2 border-transparent bg-gradient-to-r from-blue-100/70 to-blue-100/40 px-4 py-[14px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)] transition-all duration-300 ease-in-out hover:border-primary md:gap-[26px]"
    >
      <div class="flex items-center">
        <base-img
          :aspect-ratio="imgAspectRatio"
          :src="img"
          :minWidth="imgWidth"
          :minHeight="imgHeight"
          class="overflow-hidden !rounded-8"
        />
      </div>
      <div
        class="text flex flex-1 flex-wrap items-center justify-between gap-3 text-14/20 text-primary"
      >
        <span>{{ title }}</span>
        <span class="sm:mx-auto md:mx-0 lg:mx-auto">{{ priceFormatted }}</span>
      </div>
      <base-btn
        class="size-10 min-h-0 rounded-12 bg-primary p-0"
        @click.stop="clickBtn"
      >
        <div>
          <nuxt-icon
            name="base:price-page-shopping"
            class="m-auto text-20 text-white"
          />
        </div>
      </base-btn>
    </div>
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div
        v-if="isShow"
        class="absolute bottom-0 right-0 z-1 mt-3 w-full translate-y-full bg-transparent pt-4"
      >
        <elements-image-box-item-29
          :title="title"
          :img="img"
          :color="color"
          :colorClass="colorClass"
          :price="price"
          :guarantee="guarantee"
        />
      </div>
    </transition>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["clickBtn"]);

  const props = defineProps({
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
      default: "32px",
    },
    /**
     *
     */
    imgHeight: {
      type: String,
      default: "40px",
    },
    /**
     *
     */
    imgAspectRatio: {
      type: Number,
      default: 32 / 40,
    },
    /**
     *
     */
    item: {
      type: [Array, Object],
      default: () => {},
    },
    /**
     *
     */
    guarantee: {
      type: String,
      default: "",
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
  });

  ///// refs /////
  const isShow = ref(false);

  ///// composables/stores /////

  ///// computed /////
  /* eslint-disable */
  const priceFormatted = computed(() => `${formatNumber(props.price)} تومان`);

  ///// functions /////
  const clickBtn = () => emit("clickBtn", props.item);

  ///// watchers /////

  ///// lifecycle /////
</script>
