<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :labelClass="labelClass"
    :inputClass="[
      'form-textarea-input !items-start !px-0 !block',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
        [`!bg-${backgroundColor}`]: !!backgroundColor,
      },
      contentClass,
    ]"
    class="form-textarea"
  >
    <textarea
      v-model="vModel"
      class="textarea block w-full !border-none bg-transparent !outline-none"
      :style="{ resize: noResize ? 'none' : undefined }"
      :disabled="$attrs.disabled"
      v-bind="$attrs"
      @keyup.enter="$emit('keyup', $event)"
    />
  </form-input>
</template>

<script setup>
  const emit = defineEmits(["keyup", "update:modelValue"]);

  const props = defineProps({
    modelValue: {
      type: String,
      required: true,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    label: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    backgroundColor: {
      type: String,
      default: "white",
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
    variant: {
      type: String,
      default: "filled",
    },
    noResize: {
      type: Boolean,
      default: false,
    },
    height: {
      type: String,
      default: "unset",
    },
    rounded: {
      type: String,
      default: "12px",
    },
    contentClass: {
      type: String,
      default: "",
    },
  });

  const vModel = computed({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", toEnglishNumber(val?.trim())),
  });
</script>

<style lang="scss">
  .form-textarea-input {
    border-radius: v-bind(rounded) !important;
    background: v-bind(backgroundColor) !important;
    textarea {
      height: v-bind(height) !important;
    }
  }
</style>
