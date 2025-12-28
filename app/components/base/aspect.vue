<template>
  <div class="base-aspect">
    <div
      v-if="props.aspectRatio"
      class="base-aspect__resizer"
      :style="styles"
    />
    <div
      class="base-aspect__content"
      :class="{ 'has-ratio': props.aspectRatio }"
    >
      <slot />
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    aspectRatio: {
      type: [String, Number],
      default: undefined,
    },
  });

  const styles = computed(() => {
    if (!props.aspectRatio) return {};

    const ratio = Number(props.aspectRatio);

    return {
      paddingBottom: `${(1 / ratio) * 100}%`,
    };
  });
</script>

<style lang="scss" scoped>
  .base-aspect {
    display: flex;
    // flex: 1 0 auto;
    max-height: 100%;
    max-width: 100%;
    overflow: hidden;
    position: relative;

    .base-aspect__resizer {
      width: 100%;
      height: 0;
    }

    .has-ratio {
      position: relative;
      height: auto;

      &.base-aspect__content {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        width: 100%;
        height: 100%;
      }
    }

    &__content {
      width: 100%;
      height: 100%;
    }
  }
</style>
