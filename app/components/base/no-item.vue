<template>
  <div
    class="flex w-full flex-col items-center text-primary"
    :class="{ 'full-viewport': expandViewport }"
  >
    <base-img
      contain
      height="80px"
      width="80px"
      class="mb-5 text-primary"
      alt="موردی برای نمایش وجود ندارد"
      src="icons/no-item.svg"
    />
    <slot> موردی برای نمایش وجود ندارد. </slot>
  </div>
</template>

<script>
  export default {
    props: {
      expandViewport: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .full-viewport {
    height: 80vh;
  }
</style>
