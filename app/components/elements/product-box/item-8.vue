<template>
  <div v-if="loading">
    <base-skeleton width="100%" height="320px" class="rounded-12" />
  </div>
  <div v-else class="relative h-fit">
    <div class="absolute right-0 top-0 size-full" :class="backdrop" />
    <div class="product-box-item-8 relative z-1" :class="mergedContentClass">
      <div class="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[22px]">
        <base-img
          :src="img"
          :alt="img"
          :width="imgWidth"
          :height="imgHeight"
          v-bind="imgAttrs"
        />
      </div>

      <div :class="mergedTitleClass">
        {{ title }}
      </div>
      <div :class="mergedPriceClass">
        {{ price }}
      </div>

      <div class="mx-auto w-fit">
        <div :class="mergedDescClass">
          {{ desc }}
        </div>
        <ul :class="mergedfeaturesClass">
          <li v-for="(item, i) in features" :key="item ?? i"> {{ item }} </li>
        </ul>
      </div>
      <base-btn
        v-if="isBtn"
        :variant="btnVariant"
        :class="btnBg"
        :to="link"
        class="mt-10 w-full rounded-16 p-3 !text-dark-gray"
      >
        {{ btnText }}
      </base-btn>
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
     * image source
     */
    img: {
      type: String,
      default: "/svg/hr-prices-diamond.svg",
    },
    /**
     * image width
     */
    imgWidth: {
      type: [Number, String],
      default: "70px",
    },
    /**
     * image height
     */
    imgHeight: {
      type: [Number, String],
      default: "70px",
    },
    /**
     * duration
     */
    title: {
      type: String,
      default: "",
    },
    /**
     * price
     */
    price: {
      type: String,
      default: "",
    },
    /**
     * description
     */
    desc: {
      type: String,
      default: "به ازای هر کاربر در ماه",
    },
    /**
     * features
     */
    features: {
      type: Array,
      default: () => [],
    },
    /**
     * btn text
     */
    btnText: {
      type: String,
      default: "خرید",
    },
    /**
     * content class
     */
    contentClass: {
      type: String,
      default: "",
    },
    gradientColor: {
      type: String,
      default: "purple/70",
    },
    /**
     * btn bg
     */
    btnBg: {
      type: String,
      default: "purple",
    },
    /**
     * title class
     */
    priceClass: {
      type: String,
      default: "",
    },
    /**
     * btn variant
     */
    btnVariant: {
      type: String,
      default: "text",
    },
    /**
     * loading
     */
    loading: {
      type: Boolean,
      default: false,
    },
    backdrop: {
      type: String,
      default: "",
    },
    imgAttrs: {
      type: String,
      default: "",
    },
    link: {
      type: String,
      default: "",
    },
    /**
     *
     */
    isBtn: {
      type: Boolean,
      default: true,
    },
    /**
     *
     */
    descClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    featuresClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    titleClass: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const mergedContentClass = computed(() => {
    return twMerge(
      `relative rounded-16 bg-gradient-to-br from-${props.gradientColor} to-white/40 pt-[59px] md:pt-[70px] pb-6 md:pb-12 px-10 shadow-[0px_19.64px_39.28px_0px_rgba(0,0,0,0.1)]`,
      props.contentClass,
    );
  });

  const mergedTitleClass = computed(() => {
    return twMerge(
      "text-center font-bold md:font-normal text-14 md:text-16 leading-20 text-dark-gray mb-4",
      props.titleClass,
    );
  });

  const mergedPriceClass = computed(() => {
    return twMerge(
      "text-center font-bold text-20 md:text-24 leading-20 text-primary mb-5 mb-4",
      props.priceClass,
    );
  });

  const mergedDescClass = computed(() => {
    return twMerge(
      "text-14 text-center font-bold md:text-16 text-dark-gray leading-27 mb-4",
      props.descClass,
    );
  });

  const mergedfeaturesClass = computed(() => {
    return twMerge(
      "list-inside list-disc text-right text-14 md:text-16 text-dark-gray leading-27",
      props.featuresClass,
    );
  });

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
