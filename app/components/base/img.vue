<template>
  <base-aspect
    :aspect-ratio="aspectRatio ? normalizedRatio : undefined"
    class="base-img relative overflow-hidden empty:hidden"
    :style="{ width, height, minWidth, minHeight, maxWidth, maxHeight }"
  >
    <nuxt-img
      :src="src"
      :format="format"
      :quality="quality"
      :loading="loading"
      :position="position"
      :alt="alt"
      class="h-full w-full"
      :class="[mergedImgClass, { hidden: hasError, 'opacity-0': isLoading }]"
      :style="{ width, height, minWidth, minHeight, maxWidth, maxHeight }"
      v-bind="{ ...$attrs, class: '' }"
      @load="handleLoad"
      @error="handleError"
    />
    <div
      v-if="isLoading || (hasError && src)"
      class="absolute inset-0 flex items-center justify-center"
    >
      <base-skeleton v-if="isLoading" height="100%" />
      <nuxt-icon
        v-if="hasError"
        name="uil:image-broken"
        size="16"
        class="text-gray-500"
      />
    </div>
    <div
      class="absolute left-0 right-0 top-0"
      :class="fillContent ? 'bottom-0' : 'h-fit'"
    >
      <slot />
    </div>
  </base-aspect>
</template>

<script setup>
  const props = defineProps({
    src: {
      type: String,
      default: "",
    },
    alt: {
      type: String,
      default: "",
    },
    quality: {
      type: [Number, String],
      default: 80,
    },
    loading: {
      type: String,
      default: "lazy",
      validator: (value) => ["lazy", "eager"].includes(value),
    },
    format: {
      type: [String, undefined],
      default: undefined,
    },
    cover: {
      type: Boolean,
      default: false,
    },
    position: {
      type: String,
      default: "center",
    },
    aspectRatio: {
      type: [String, Number, undefined],
      default: undefined,
    },
    width: {
      type: [String, Number],
      default: "100%",
    },
    height: {
      type: [String, Number],
      default: "100%",
    },
    minWidth: {
      type: [String, Number, undefined],
      default: undefined,
    },
    minHeight: {
      type: [String, Number, undefined],
      default: undefined,
    },
    maxWidth: {
      type: [String, Number, undefined],
      default: undefined,
    },
    maxHeight: {
      type: [String, Number, undefined],
      default: undefined,
    },
    imgClass: {
      type: String,
      default: "",
    },
    fillContent: {
      type: Boolean,
      default: false,
    },
  });

  const isLoading = ref(false);
  const hasError = ref(false);

  const normalizedRatio = computed(() => {
    if (typeof props.aspectRatio === "number") return props.aspectRatio;
    if (typeof props.aspectRatio === "string") {
      const [width, height] = props.aspectRatio.split("/").map(Number);

      return width / height;
    }

    return undefined;
  });

  const mergedImgClass = computed(() => {
    return twMerge(
      props.cover ? "object-cover" : "object-contain",
      props.imgClass,
    );
  });

  const handleError = () => {
    isLoading.value = false;
    hasError.value = true;
  };

  const handleLoad = () => {
    isLoading.value = false;
    hasError.value = false;
  };
</script>
