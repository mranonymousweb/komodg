<template>
  <div v-if="loading">
    <base-skeleton width="50%" height="40px" class="mx-auto mb-3 !rounded-12" />
    <base-skeleton height="100px" class="mb-3 !rounded-12" />
  </div>
  <base-row v-else :class="contentClassComputed" :noGutters="isNoGutters">
    <base-col
      v-if="title"
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 2 : 1"
    >
      <slot name="title" :title="title">
        <div :class="titleClassComputed">{{ title }}</div>
      </slot>
    </base-col>
    <base-col
      v-if="subTitle"
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 1 : 2"
    >
      <slot name="subTitle" :subTitle="subTitle">
        <div :class="subTitleClassComputed" v-html="subTitle" />
      </slot>
    </base-col>
  </base-row>
</template>

<script setup>
  const props = defineProps({
    /**
     * title text of element
     */
    title: {
      type: String,
      default: null,
    },

    /**
     * subtitle or desc
     */
    subTitle: {
      type: String,
      default: null,
    },

    /**
     * set the box content to horizontal
     */
    horizontal: {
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
     * content Classes of this element
     */
    contentClass: {
      type: [String, Array],
      default: "",
    },

    /**
     *classes for title
     */
    titleClass: {
      type: [String, Array],
      default: "",
    },

    /**
     *classes for subtitle or desc
     */
    subTitleClass: {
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

    loading: {
      type: Boolean,
      default: false,
    },
  });

  const contentClassComputed = computed(() => {
    return twMerge("", props.contentClass);
  });

  const titleClassComputed = computed(() => {
    return twMerge(
      "width-fit-content text-18 font-extrabold text-dark-gray",
      props.titleClass,
    );
  });

  const subTitleClassComputed = computed(() => {
    return twMerge(
      "width-fit-content text-16 font-normal text-dark-gray",
      props.subTitleClass,
    );
  });
</script>
