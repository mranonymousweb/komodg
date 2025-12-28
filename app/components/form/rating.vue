<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :labelClass="labelClass"
  >
    <div
      class="rating"
      :class="[{ 'rating-disabled': disabled }, computedSize]"
    >
      <input
        v-for="i in maxRate"
        :key="i"
        type="radio"
        :readOnly="disabled"
        class="mask mask-star-2"
        :checked="vModel == i"
        @change="vModel = i"
      />
    </div>
  </form-input>
</template>

<script setup>
  const vModel = defineModel({
    type: [Number, String],
    required: true,
  });

  const props = defineProps({
    maxRate: {
      type: Number,
      default: 5,
    },
    label: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    labelClass: {
      type: String,
      default: "text-dark-gray",
    },
    size: {
      type: String,
      default: "md",
    },
  });

  const computedSize = computed(
    () =>
      ({
        xs: "rating-xs",
        sm: "rating-sm",
        md: "rating-sm",
        lg: "rating-sm",
      })[props.size],
  );
</script>

<style scoped lang="scss">
  .rating .mask-star-2:hover {
    cursor: pointer;
  }

  .rating-disabled {
    &::after {
      content: "";
      @apply absolute inset-0;
    }

    & .mask-star-2 {
      cursor: not-allowed;
      opacity: 0.7;
    }
  }
</style>
