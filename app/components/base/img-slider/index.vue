<template>
  <div class="relative">
    <!-- Main Slider -->

    <base-img-slider-dialog
      v-model="showDialog"
      :gallery="gallery"
      :index="onboarding"
    />

    <div class="relative h-full w-full overflow-hidden">
      <div
        v-for="(item, i) in gallery"
        v-show="onboarding === i"
        :key="`card-${i}`"
        class="flex h-fit w-full items-center justify-center"
        @click="showDialog = true"
      >
        <base-img-slider-item
          :src="item"
          max-width="400px"
          max-height="400px"
          height="400px"
        />
      </div>

      <button
        class="absolute left-2 top-1/2 -translate-y-1/2 transform !rounded-full bg-white p-2"
        @click="slideWindowChange(onboarding + 1)"
      >
        <nuxt-icon name="mdi-chevron-left" size="30" />
      </button>
      <button
        class="absolute right-2 top-1/2 -translate-y-1/2 transform rounded-full bg-white p-2"
        @click="slideWindowChange(onboarding - 1)"
      >
        <nuxt-icon name="mdi-chevron-right" size="30" />
      </button>
    </div>

    <!-- Thumbnail Slider -->
    <swiper
      ref="swiperRef"
      class="swiper gallery-thumbs"
      :options="swiperOptionThumbs"
      :modules="modules"
      :slides-per-view="5"
      centered-slides
      :spaceBetween="12"
      :breakpoints="breakpoints"
      @swiper="onSwiperInit"
      @slideChange="slideSwiperChange"
    >
      <swiper-slide
        v-for="(item, i) in gallery"
        :key="'swiper2' + i"
        class="cursor-pointer transition-all duration-200 ease-in-out"
        :class="
          onboarding === i
            ? 'hover:scale-100 hover:opacity-100'
            : 'scale-75 transform opacity-40'
        "
        @click="slideWindowChange(i)"
      >
        <base-img-slider-item
          :src="item"
          class="border-2 border-white"
          height="70px"
          width="70px"
          cover
        />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
  import { Swiper, SwiperSlide } from "swiper/vue";
  import { Keyboard, Pagination, Navigation } from "swiper/modules";

  import "swiper/css/pagination";
  import "swiper/css/navigation";
  import "swiper/css";

  const props = defineProps({
    gallery: {
      type: Array,
      default: () => [],
    },
    index: {
      type: Number,
      default: 0,
    },
  });

  const modules = [Navigation, Pagination, Keyboard];
  const swiperRef = ref(null);
  const swiperController = ref(null);
  const onboarding = ref(0);
  const showDialog = ref(false);

  const swiperOptionThumbs = {
    spaceBetween: 10,
    centeredSlides: true,
    slidesPerView: "auto",
    touchRatio: 0.2,
    slideToClickedSlide: true,
  };

  const breakpoints = computed(() => ({
    440: {
      slidesPerView: 5.5,
    },
    640: {
      slidesPerView: 5.5,
    },
    768: {
      slidesPerView: 5.5,
    },
    1024: {
      slidesPerView: 4.5,
    },
    1280: {
      slidesPerView: 5.5,
    },
    1536: {
      slidesPerView: 6.5,
    },
  }));

  onMounted(() => {
    slideWindowChange(+props.index);
  });

  const onSwiperInit = (swiperInstance) => {
    swiperController.value = swiperInstance;
    if (swiperRef.value && swiperRef.value.swiper) {
      swiperRef.value.swiper.controller.control = swiperController.value;
    } else {
      console.log("Swiper instance is not available yet. in swiper init");
    }
  };

  const slideSwiperChange = () => {
    if (swiperController.value) {
      onboarding.value = swiperController.value.realIndex;
    }
  };

  const slideWindowChange = (index = onboarding.value) => {
    if (swiperController.value) {
      swiperController.value.slideTo(index);
    } else {
      console.log("Swiper controller not initialized yet.");
    }
  };
</script>

<style scoped lang="scss">
  .gallery-top {
    height: 80%;
    width: 100%;
  }
  .gallery-thumbs {
    height: 100px;
    box-sizing: border-box;
    margin-top: 10px;
  }
  .gallery-image {
    color: #3e235e5b;
  }
</style>
