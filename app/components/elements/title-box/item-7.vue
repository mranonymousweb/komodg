<template>
  <div class="title-box-item-7 flex flex-col items-center">
    <h3
      class="mb-1 text-center text-12 font-semibold text-soft-black sm:text-16"
    >
      {{ titleAbove }}
    </h3>
    <!-- <h3
      class="main-title font-extra-bod text-16 sm:text-28 text-dark-gray px-3"
    >
      {{ title }}
    </h3> -->
    <div class="flex w-full items-center justify-center">
      <span :class="lineClassComputed" />
      <h3
        class="main-title text-16 font-extrabold text-dark-gray"
        :class="titleClass"
      >
        {{ title }}
      </h3>
      <span :class="lineClassComputed" />
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    /**
     * text in above of main title
     */
    titleAbove: {
      type: String,
      default: "",
    },

    /**
     * title text
     */
    title: {
      type: String,
      default: "",
    },

    lineClass: {
      type: String,
      default: "",
    },

    titleClass: {
      type: String,
      default: "sm:text-28",
    },
  });

  const lineClassComputed = computed(() => {
    return twMerge("bg-soft-black h-[1px]", props.lineClass);
  });
</script>

<style scoped lang="scss">
  .title-box-item-7 {
    .main-title {
      padding: 0 20px;
      white-space: nowrap;
    }

    .line {
      height: 2px;
    }

    @media screen and (max-width: 960px) {
      .main-title {
        padding: 0 10px;
      }
    }
  }
</style>
