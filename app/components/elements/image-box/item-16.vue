<template>
  <div class="bg-box custom-shadow mb-6 flex w-fit rounded-16 p-2">
    <nuxt-icon :name="`base:${img}`" class="h-8 w-8" />
  </div>
</template>

<script setup>
  defineProps({
    /**
     * image address
     */
    img: {
      type: String,
      required: true,
    },
  });
</script>

<style scoped lang="scss">
  .bg-box {
    background: linear-gradient(
      to top,
      hsla(218, 65%, 97%, 0.7),
      hsla(218, 65%, 97%, 0.4)
    ) !important;
  }
  .custom-shadow {
    box-shadow: 0px 20px 40px #0000001a !important;
  }
  .w-fit {
    width: fit-content !important;
  }
</style>
