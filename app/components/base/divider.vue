<template>
  <div
    class="divider"
    :class="{
      [`divider-${color}`]: color,
      'divider-start': start,
      'divider-end': end,
      'divider-horizontal': horizontal,
    }"
  >
    <slot />
  </div>
</template>

<script setup>
  defineProps({
    color: {
      type: String,
      default: "",
    },
    start: {
      type: Boolean,
      default: false,
    },
    end: {
      type: Boolean,
      default: false,
    },
    horizontal: {
      type: Boolean,
      default: false,
    },
  });
</script>
