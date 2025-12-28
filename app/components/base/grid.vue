<template>
  <div
    class="grid"
    :class="[
      cols && `grid-cols-${cols}`,
      sm && `sm:grid-cols-${sm}`,
      md && `md:grid-cols-${md}`,
      lg && `lg:grid-cols-${lg}`,
      xl && `xl:grid-cols-${xl}`,
      mergedClasses,
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
  const props = defineProps({
    cols: {
      type: [Number, String],
      default: 1,
    },
    sm: {
      type: [Number, String],
      default: null,
    },
    md: {
      type: [Number, String],
      default: null,
    },
    lg: {
      type: [Number, String],
      default: null,
    },
    xl: {
      type: [Number, String],
      default: null,
    },
    containerClass: {
      type: String,
      default: "",
    },
  });

  const mergedClasses = computed(() => twMerge("gap-4", props.containerClass));
</script>
