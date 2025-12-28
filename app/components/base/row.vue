<template>
  <div
    class="flex flex-wrap"
    :class="[
      noGutters ? '' : dense ? '-mx-1 [&>*]:p-1' : '-mx-2 [&>*]:p-2',
      {
        [`items-${align}`]: align,
        [`justify-${justify}`]: justify,
      },
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
  defineProps({
    noGutters: {
      type: Boolean,
      default: false,
    },
    dense: {
      type: Boolean,
      default: false,
    },
    align: {
      type: String,
      default: "",
      validator: (val) =>
        ["start", "center", "end", "baseline", "stretch", ""].includes(val),
    },
    justify: {
      type: String,
      default: "",
      validator: (val) =>
        ["start", "center", "end", "between", "around", ""].includes(val),
    },
  });
</script>
