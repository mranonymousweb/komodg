<template>
  <div v-if="loading" class="relative h-fit">
    <base-skeleton height="112px" class="rounded-16" />
    <base-skeleton
      height="60px"
      width="60px"
      class="!absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-8"
    />
  </div>
  <div v-else class="image-box-item-23" :class="mergedContentClass">
    <div :class="mergedIconContainerClass">
      <base-img
        :src="icon"
        :width="imgWidth"
        :height="imgHeight"
        :class="mergedIconClass"
        :aspect-ratio="imgAspectRatio"
        :imgBind="imgBind"
      />
    </div>
    <span :class="mergedTitleClass">{{ title }}</span>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const props = defineProps({
    /**
     * !!! nuxt-icon not base-img icon address
     */
    icon: {
      type: String,
      required: true,
    },
    /**
     * title
     */
    title: {
      type: String,
      required: true,
    },
    /**
     * content classes
     */
    contentClass: {
      type: String,
      default: "",
    },
    /**
     * icon classes
     */
    iconClass: {
      type: String,
      default: "",
    },
    /**
     * title classes
     */
    titleClass: {
      type: String,
      default: "",
    },
    /**
     * icon container classes
     */
    iconContainerClass: {
      type: String,
      default: "",
    },
    /**
     * loading
     */
    loading: {
      type: Boolean,
      default: false,
    },
    /**
     * image width
     */
    imgWidth: {
      type: String,
      default: "40px",
    },
    /**
     * image height
     */
    imgHeight: {
      type: String,
      default: "40px",
    },
    /**
     * image aspect ratio
     */
    imgAspectRatio: {
      type: [String, Number, undefined],
      default: undefined,
    },
    /**
     * image bind
     */
    imgBind: {
      type: Object,
      default: () => ({}),
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const mergedContentClass = computed(() => {
    return twMerge(
      "classGPU relative rounded-16 bg-gradient-to-br from-white/70 to-white/40 pt-14 pb-5 md:pb-9 px-3 flex flex-col items-center  shadow-[0_20px_40px_0px_#0000001a] md:backdrop-blur-xl",
      props.contentClass,
    );
  });

  const mergedIconContainerClass = computed(() => {
    return twMerge(
      "absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 p-[10px] bg-white rounded-8 flex justify-center items-center",
      props.iconContainerClass,
    );
  });

  const mergedIconClass = computed(() => {
    return twMerge("", props.iconClass);
  });

  const mergedTitleClass = computed(() => {
    return twMerge(
      "font-bold text-12 md:text-16 leading-15 md:leading-20 text-center",
      props.titleClass,
    );
  });

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
