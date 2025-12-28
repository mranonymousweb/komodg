<template>
  <swiper
    :keyboard="{
      enabled: hasKeyboard,
    }"
    :centeredSlides="center"
    :autoplay="{
      enabled: !!autoPlayDelay,
      delay: autoPlayDelay,
    }"
    :pagination="{
      enabled: hasPagination,
      clickable: hasPagination,
    }"
    :speed="speed"
    :simulateTouch="simulateTouch"
    :grabCursor="grabCursor"
    :navigation="hasNavigation"
    :slides-per-view="initialSlides"
    :space-between="spaceBetween"
    :loop="loop"
    :coverflowEffect="coverflowEffect"
    :effect="effect"
    class="base-swiper w-full"
    :class="hasNavigateBackground && 'navigate-background'"
    :style="swiperStyle"
    :breakpoints="breakpoints"
    :modules="modules"
    v-bind="$attrs"
    @swiper="onSwiperInit"
    @slideChange="slideSwiperChange"
  >
    <swiper-slide
      v-for="(item, i) in loading ? Array(loaderCount) : items"
      :key="item?.id ?? i"
    >
      <slot v-if="loading" name="loading">
        <base-skeleton width="100%" :class="heightLoader" />
      </slot>
      <slot v-else :item="item" :index="i" />
    </swiper-slide>
  </swiper>
</template>

<script setup>
  import { Swiper, SwiperSlide } from "swiper/vue";
  import {
    Autoplay,
    Keyboard,
    Pagination,
    Navigation,
    EffectCoverflow,
  } from "swiper/modules";

  import "swiper/css/pagination";
  import "swiper/css/navigation";
  import "swiper/css";
  import "swiper/css/effect-coverflow";

  const vModel = defineModel({
    type: [Number, String],
    default: "",
  });

  // Define props
  const props = defineProps({
    sizes: {
      type: Object,
      default: () => ({}),
    },
    items: {
      type: Object,
      required: true,
    },
    spaceBetween: {
      type: Number,
      default: 20,
    },
    hasKeyboard: {
      type: Boolean,
      default: true,
    },
    hasNavigation: {
      type: Boolean,
      default: false,
    },
    center: {
      type: Boolean,
      default: false,
    },
    hasPagination: {
      type: Boolean,
      default: false,
    },
    autoPlayDelay: {
      type: Number,
      default: 0,
    },
    loop: {
      type: Boolean,
      default: false,
    },
    loaderCount: {
      type: Number,
      default: 8,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    coverflowEffect: {
      type: [Object, undefined],
      default: undefined,
    },
    grabCursor: {
      type: Boolean,
      default: false,
    },
    simulateTouch: {
      type: Boolean,
      default: true,
    },
    effect: {
      type: [String, undefined],
      default: undefined,
    },
    speed: {
      type: Number,
      default: 500,
    },
    showImage: {
      type: Boolean,
      default: false,
    },
    hasNavigateBackground: {
      type: Boolean,
      default: false,
    },
  });

  const { $display } = useNuxtApp();

  const swiperController = ref(null);
  const modules = [Keyboard, Pagination, Navigation, Autoplay, EffectCoverflow];

  const initialSlides = computed(() => {
    return (
      (import.meta.server
        ? props.sizes[$display.current]
        : (props.sizes.xxs ?? props.sizes.xs)) ?? "auto"
    );
  });

  const breakpoints = computed(() => ({
    440: {
      slidesPerView: props.sizes.xs || "auto",
    },
    640: {
      slidesPerView: props.sizes.sm || "auto",
    },
    768: {
      slidesPerView: props.sizes.md || "auto",
    },
    1024: {
      slidesPerView: props.sizes.lg || "auto",
    },
    1280: {
      slidesPerView: props.sizes.xl || "auto",
    },
    1536: {
      slidesPerView: props.sizes["2xl"] || "auto",
    },
  }));

  const swiperStyle = computed(() => ({
    "--swiper-background-image": props.showImage
      ? "url(/tmp/bg/1.png)"
      : "none",
  }));

  const onSwiperInit = (swiperInstance) => {
    swiperController.value = swiperInstance;
    if (swiperInstance && swiperInstance.controller)
      swiperInstance.controller.control = swiperController.value;
    else console.log("Swiper instance is not available yet. in swiper init");
  };

  const slideSwiperChange = () => {
    if (swiperController.value) vModel.value = swiperController.value.realIndex;
  };
</script>

<style lang="scss">
  .base-swiper {
    .swiper-slide {
      box-sizing: border-box !important;
      height: unset !important;
      width: fit-content;
    }

    .swiper-pagination-bullet {
      transition: var(--btn-transition);
      padding-bottom: 0.68rem;
      @apply bg-primary;
      opacity: 1;
      width: 18px;
      height: 10px;
      border-radius: 400px;

      &:not(.swiper-pagination-bullet-active) {
        @apply bg-primary/60;
        width: 10px;
        height: 10px;
        border-radius: 200px;
      }
    }

    &.navigate-background::after {
      content: "";
      width: 10rem;
      height: 4.18rem;
      margin: auto;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background-image: var(--swiper-background-image);
      z-index: 1;
      @apply hidden sm:block;
    }
  }
</style>
