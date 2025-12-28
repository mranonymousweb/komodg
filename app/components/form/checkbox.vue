<template>
  <form-input
    v-bind="$attrs"
    :hide-details="hideDetails"
    class="flex cursor-pointer items-center"
    @click="vModel = !vModel"
  >
    <div class="flex items-center">
      <input
        v-model="checked"
        type="checkbox"
        class="checkbox"
        height="21px"
        width="20px"
        :disabled="disabled"
        :class="[
          disabled ? 'bg-gray-200' : `${colorClass}`,
          round,
          checkboxClass,
        ]"
      />
      <span class="label-text" :class="labelClass">{{ label }}</span>
    </div>
  </form-input>
</template>

<script setup>
  import { computed } from "vue";

  const checked = defineModel({
    type: Boolean,
    default: false,
  });

  const props = defineProps({
    modelValue: { type: [Array, String, Number, Object], default: () => [] },
    label: {
      type: String,
      default: "",
    },
    labelClass: {
      type: String,
      default: "text-dark-gray pr-3",
    },
    color: {
      type: String,
      default: "primary",
    },
    round: {
      type: String,
      default: "rounded-sm",
    },
    checkboxClass: {
      type: String,
      default: "",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    hideDetails: {
      type: Boolean,
      default: true,
    },
  });

  const colorClass = computed(() => {
    const colorMap = {
      primary: "checkbox-primary",
      secondary: "checkbox-secondary",
      accent: "checkbox-accent",
      success: "checkbox-success",
      warning: "checkbox-warning",
      error: "checkbox-error",
      info: "checkbox-info",
    };

    return colorMap[props.color] || "checkbox-primary";
  });
</script>
