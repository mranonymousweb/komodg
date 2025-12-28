<template>
  <client-only v-if="isZoom">
    <template #fallback>
      <base-img
        class="m-auto cursor-pointer overflow-hidden !rounded-16"
        :src="src"
        :cover="cover"
        :max-height="maxHeight"
        :max-width="maxWidth"
        :height="height"
        :width="width"
        v-bind="$attrs"
      />
    </template>

    <zoom-img
      :src="src"
      :zoom-type="zoomType"
      :trigger="trigger"
      :zoom-scale="zoomScale"
      :showImgMap="showImgMap"
      :showZoomBtns="showZoomBtns"
      :persist="persist"
      :style="{ maxHeight, maxWidth, height, width }"
    />
  </client-only>

  <base-img
    v-else
    class="m-auto cursor-pointer overflow-hidden !rounded-16"
    :src="src"
    :cover="cover"
    :max-height="maxHeight"
    :max-width="maxWidth"
    :height="height"
    :width="width"
    v-bind="$attrs"
  />
</template>

<script setup>
  import { ZoomImg } from "vue3-zoomer";
  defineProps({
    src: {
      type: String,
      required: true,
    },
    cover: {
      type: Boolean,
      default: false,
    },

    maxHeight: {
      type: String,
      default: "200px",
    },
    maxWidth: {
      type: String,
      default: "200px",
    },

    height: {
      type: String,
      default: undefined,
    },
    width: {
      type: String,
      default: undefined,
    },
    isZoom: {
      type: Boolean,
      default: false,
    },
    zoomScale: {
      type: Number,
      default: 3,
    },
    trigger: {
      type: String,
      default: "hover",
      validator(value) {
        return ["hover", "click"].includes(value);
      },
    },
    zoomType: {
      type: String,
      default: "move",
      validator(value) {
        return ["move", "drag"].includes(value);
      },
    },
    showImgMap: {
      type: Boolean,
      default: false,
    },
    showZoomBtns: {
      type: Boolean,
      default: false,
    },
    persist: {
      type: Boolean,
      default: false,
    },
  });
</script>
