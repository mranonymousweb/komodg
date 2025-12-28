<template>
  <div
    class="image-box-27"
    :class="contentClassMerged"
    :style="{ backgroundColor: titleColor }"
  >
    <span :class="titleClassMerged">
      {{ title }}
    </span>
    <div :class="imgClassMerged" :style="{ backgroundColor: iconColor }">
      <base-img
        :src="img"
        :width="imgWidth"
        :height="imgHeight"
        :aspect-ratio="aspectRatio"
      />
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
     * title of box
     */
    title: {
      type: String,
      default: "",
    },
    /**
     * title of box
     */
    img: {
      type: String,
      default: "",
    },
    /**
     * image width
     */
    imgWidth: {
      type: String,
      default: "28px",
    },
    /**
     *img height
     */
    imgHeight: {
      type: String,
      default: "28px",
    },
    /**
     * aspectRatio of image
     */
    aspectRatio: {
      type: [Number, String],
      default: 1 / 1,
    },
    /**
     * content of class
     */
    contentClass: {
      type: String,
      default: "",
    },
    /**
     * content of class
     */
    titleClass: {
      type: String,
      default: "",
    },
    /**
     * content of class
     */
    imgClass: {
      type: String,
      default: "",
    },
    /**
     * if you what to change title color use thsi ** no contentClass **
     */
    titleColor: {
      type: String,
      default: "#C9D4FF80",
    },
    /**
     * if you what to change title color use thsi ** no imgClass **
     */
    iconColor: {
      type: String,
      default: "#728DFD",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const contentClassMerged = computed(() =>
    twMerge(
      props.contentClass,
      "rounded-13 flex items-center justify-between size-fit max-h-9 min-w-[110px]",
    ),
  );

  const titleClassMerged = computed(() =>
    twMerge(
      "text-center text-13/20 text-dark-gray p-2 flex-1",
      props.titleClass,
    ),
  );

  const imgClassMerged = computed(() =>
    twMerge(
      " size-10 rounded-13 flex items-center justify-center",
      props.imgClass,
    ),
  );

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
