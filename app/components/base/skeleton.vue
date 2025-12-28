<template>
  <div :class="contentClassComputed" :style="{ width, height }">
    <base-aspect :aspectRatio="aspectRatio" />
  </div>
</template>

<script setup>
  const props = defineProps({
    width: {
      type: String,
      default: "100%",
    },
    height: {
      type: String,
      default: "auto",
    },
    contentClass: {
      type: String,
      default: "",
    },
    aspectRatio: {
      type: [String, Number],
      default: undefined,
    },
  });

  const contentClassComputed = computed(() => {
    return twMerge("skeleton-loader rounded-4", props.contentClass);
  });
</script>

<style lang="scss" scoped>
  .skeleton-loader {
    background: rgba(0, 0, 0, 0.12);
    position: relative;
    overflow: hidden;

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        90deg,
        hsla(0, 0%, 100%, 0),
        hsla(0, 0%, 100%, 0.3),
        hsla(0, 0%, 100%, 0)
      );
      animation: skeleton-loading 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
  }

  @keyframes skeleton-loading {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
</style>
