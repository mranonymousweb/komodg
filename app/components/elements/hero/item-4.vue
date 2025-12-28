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
      <base-skeleton width="250px" height="250px" class="!rounded-full" />
    </base-col>
  </base-row>

  <base-row v-else :no-gutters="isNoGutters">
    <base-col
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 2 : 1"
      :class="colImgClassComputed"
    >
      <elements-image-slider-item-1 :items="items" class="m-auto" />
    </base-col>
    <base-col
      :cols="horizontal ? 6 : 12"
      :order="inverted ? 1 : 2"
      :class="colTextClassComputed"
    >
      <elements-text-box-item-2
        :title="title"
        :subTitle="subTitle"
        :description="description"
        :horizontal="textHorizontal"
        :inverted="textInverted"
        :contentClass="textContentClass"
        :titleClass="titleClass"
        :subTitleClass="subTitleClass"
        :descriptionClass="descriptionClass"
        :isNoGutters="isNoGutters"
      />
      <slot />
    </base-col>
  </base-row>
</template>

<script setup>
  defineProps({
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

    items: {
      type: Array,
      default: () => [],
    },
  });
</script>
