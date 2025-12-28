<template>
  <base-row v-if="loading" class="w-full">
    <base-col cols="12" md="6" class="order-2 flex flex-col gap-4 md:order-1">
      <base-skeleton width="50%" height="40px" class="!rounded-12" />
      <base-skeleton height="" class="min-h-[100px] flex-1 !rounded-12" />
      <div class="flex items-center justify-center gap-4">
        <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
        <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
      </div>
    </base-col>
    <base-col
      cols="12"
      md="6"
      class="order-1 flex items-center justify-center md:order-2"
    >
      <base-skeleton width="250px" height="250px" class="!rounded-16" />
    </base-col>
  </base-row>
  <base-row v-else :noGutters="isNoGutters">
    <base-col
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 2 : 1"
      :class="colImgClassComputed"
    >
      <base-img
        v-if="!videoSrc"
        :class="imgClassComputed"
        :src="img"
        :width="imgWidth"
        :height="imgHeight"
        :maxWidth="imgMaxWidth"
        :maxHeight="imgMaxHeight"
        :aspectRatio="imgAspectRatio"
        v-bind="imgBind"
      />
      <base-video
        v-else
        :videoSrc="videoSrc"
        :imageSrc="videoImageSrc"
        :aspectRatio="videoAspectRatio"
        :v-bind="videoBind"
        :class="videoClassComputed"
      />
    </base-col>
    <base-col
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 1 : 2"
      :class="colTextClassComputed"
    >
      <elements-text-box-item-5
        :contentClass="textContentClass"
        :title="title"
        :subTitle="subTitle"
        :horizontal="textHorizontal"
        :inverted="textInverted"
        :titleClass="titleClass"
        :subTitleClass="subTitleClass"
        :isNoGutters="isNoGutters"
      />
      <slot />
    </base-col>
  </base-row>
</template>

<script setup>
  const props = defineProps({
    /**
     * img address of element
     */
    img: {
      type: String,
      default: "",
    },

    /**
     * this is the title
     */
    title: {
      type: String,
      default: null,
    },

    /**
     * this is subtitle or desc (description)
     */
    subTitle: {
      type: String,
      default: "",
    },

    /**
     * set the box content to horizontal
     */
    horizontal: {
      type: Boolean,
      default: false,
    },

    /**
     * set the text content to horizontal
     */
    textHorizontal: {
      type: Boolean,
      default: false,
    },

    /**
     * change the order of elements
     */
    inverted: {
      type: Boolean,
      default: false,
    },

    /**
     * change the order of texts
     */
    textInverted: {
      type: Boolean,
      default: false,
    },

    /**
     *classes for img
     */
    imgClass: {
      type: [String, Array],
      default: "",
    },

    /**
     * text content classes
     */
    textContentClass: {
      type: [String, Array],
      default: "",
    },

    /**
     * classes for title
     */
    titleClass: {
      type: [String, Array],
      default: "",
    },

    /**
     * classes for subtitle or desc
     */
    subTitleClass: {
      type: [String, Array],
      default: "",
    },

    // *** image props ***
    /**
     * width of image
     */
    imgWidth: {
      type: String,
      default: "",
    },

    /**
     * height of image
     */
    imgHeight: {
      type: String,
      default: "",
    },

    /**
     * max width of image
     */
    imgMaxWidth: {
      type: String,
      default: "",
    },

    /**
     * max height of image
     */
    imgMaxHeight: {
      type: String,
      default: "",
    },

    /**
     * aspect ratio of image
     */
    imgAspectRatio: {
      type: [String, Number],
      default: "",
    },

    /**
     * set class for base-col that are the parent of the img element.
     */
    colImg: {
      type: [String, Array],
      default: "",
    },

    /**
     * set class for base-col that are the parent of the text element.
     */
    colText: {
      type: [String, Array],
      default: "",
    },

    /**
     * set the base-row is no getters or not
     */
    isNoGutters: {
      type: Boolean,
      default: false,
    },
    /**
     * bind props for base-img element
     */
    imgBind: {
      type: [Object, Array],
      default: () => ({}),
    },
    /**
     * set the loading state of the component
     */
    loading: {
      type: Boolean,
      default: false,
    },
    /**
     * video src of element
     */
    videoSrc: {
      type: String,
      default: "",
    },
    /**
     * video image src of element
     */
    videoImageSrc: {
      type: [String, undefined],
      default: undefined,
    },
    /**
     * aspect ratio of video
     */
    videoAspectRatio: {
      type: [Number, String],
      default: "",
    },
    /**
     * bind props for base-video element
     */
    videoBind: {
      type: [Object, Array],
      default: () => ({}),
    },
    /**
     * classes for video
     */
    videoClass: {
      type: [String, Array],
      default: "",
    },
  });

  const imgClassComputed = computed(() => {
    return twMerge("", props.imgClass);
  });

  const colImgClassComputed = computed(() => {
    return twMerge("", props.colImg);
  });

  const colTextClassComputed = computed(() => {
    return twMerge("", props.colText);
  });

  const videoClassComputed = computed(() => {
    return twMerge("", props.videoClass);
  });
</script>
