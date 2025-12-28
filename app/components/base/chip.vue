<template>
  <div
    class="badge"
    :class="[
      color && `badge-${color}`,
      outline && 'badge-outline',
      size === 'lg' && 'badge-lg',
      size === 'sm' && 'badge-sm',
      size === 'xs' && 'badge-xs',
    ]"
    v-bind="$attrs"
  >
    <slot />
  </div>
</template>

<script setup>
  defineProps({
    color: {
      type: String,
      validator: (value) =>
        [
          "primary",
          "secondary",
          "accent",
          "ghost",
          "info",
          "success",
          "warning",
          "error",
        ].includes(value),
      default: null,
    },
    outline: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      validator: (value) => ["xs", "sm", "md", "lg"].includes(value),
      default: "md",
    },
  });
</script>
