<template>
  <div class="flex flex-col items-center justify-center">
    <h4 class="text-purple mb-4 !font-[DigiAnil] text-16 font-bold md:text-32">
      {{ topTitle }}
    </h4>
    <div class="relative mb-10">
      <slot name="title" />
    </div>
  </div>
</template>

<script setup>
  defineProps({
    topTitle: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss" scoped></style>
