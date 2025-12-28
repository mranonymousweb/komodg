<template>
  <div
    class="relative !z-10 flex h-[68px] items-center justify-between rounded-12 bg-opacity-70 bg-gradient-to-r from-[#f1f5fc] via-[#f1f5fc] to-[#f1f5fc] px-6 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.1)]"
  >
    <p class="w-full text-right text-dark-gray">{{ title }}</p>

    <base-img v-if="iconSrc" :src="iconSrc" width="24px" height="24px" />
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: "",
    },
    iconSrc: {
      type: String,
      default: "",
    },
  });
</script>
