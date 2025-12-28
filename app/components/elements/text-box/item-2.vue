<template>
  <base-row :class="contentClassComputed" :noGutters="isNoGutters">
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
    <base-col
      v-if="description"
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 1 : 2"
    >
      <slot name="description" :description="description">
        <div :class="descriptionClassComputed" v-html="description" />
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
     * subtitle
     */
    subTitle: {
      type: String,
      default: null,
    },

    /**
     * description
     */
    description: {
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
      type: String,
      default: "",
    },

    /**
     *classes for title
     */
    titleClass: {
      type: String,
      default: "",
    },

    /**
     *classes for subtitle
     */
    subTitleClass: {
      type: String,
      default: "",
    },

    /**
     *classes for description
     */
    descriptionClass: {
      type: String,
      default: "",
    },

    /**
     * set the base-row is no getters or not
     */
    isNoGutters: {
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

  const descriptionClassComputed = computed(() => {
    return twMerge("width-fit-content text-dark-gray", props.descriptionClass);
  });
</script>
