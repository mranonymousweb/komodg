<template>
  <div ref="container" class="scrollable-container">
    <div
      class="scrollable-wrapper"
      :class="{ 'hide-scrollbar': hideScrollbar }"
    >
      <div
        v-for="(item, index) in items"
        :key="index"
        :style="{
          flex: `0 0 ${itemWidth}`,
          maxWidth: itemWidth,
        }"
        class="scrollable-item"
      >
        <slot name="item" :item="item" :index="index">
          {{ item }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    items: {
      type: Array,
      required: true,
    },
    gap: {
      type: String,
      default: "8px",
    },
    hideScrollbar: {
      type: Boolean,
      default: false,
    },
    breakpoints: {
      type: Object,
      default: () => ({
        xxs: "auto",
        xs: "auto",
        sm: "auto",
        md: "auto",
        lg: "auto",
        xl: "auto",
      }),
    },
  });

  const { $display } = useNuxtApp();

  const itemWidth = computed(() =>
    $display.current
      ? props.breakpoints[$display.current] == "auto"
        ? "auto"
        : `${100 / props.breakpoints[$display.current]}%`
      : "100%",
  );
</script>

<style scoped lang="scss">
  .scrollable-container {
    width: 100%;
    position: relative;
    overflow: hidden;
  }

  .scrollable-wrapper {
    display: flex;
    overflow-x: auto;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    padding: 4px;
    gap: v-bind(gap);
  }

  .scrollable-item {
    flex-shrink: 0;
  }

  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
</style>
