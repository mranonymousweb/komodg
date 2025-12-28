<template>
  <a
    :href="link"
    target="_blank"
    class="social-button flex cursor-pointer items-center justify-center gap-2 rounded-16 px-6 py-3 transition-all duration-300 hover:scale-[1.02]"
    :class="gradient"
    :style="{
      width: width,
      height: height,
    }"
  >
    <nuxt-icon :name="img" class="text-white" :size="iconSize" />
    <span class="text-12 tracking-[5px] text-white">
      {{ title }}
    </span>
  </a>
</template>

<script setup>
  defineProps({
    img: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: "Viana.system",
    },
    width: {
      type: String,
      default: "",
    },
    gradient: {
      type: String,
      default: "",
    },
    height: {
      type: String,
      default: "48px",
    },
    iconSize: {
      type: Number,
      default: 24,
    },
    link: {
      type: String,
      default: "#",
    },
  });
</script>

<style scoped lang="scss">
  .social-button {
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

    &:hover {
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    }
  }
</style>
