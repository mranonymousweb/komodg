<template>
  <form-input
    :modelValue="modelValue"
    :label="label"
    :hint="hint"
    :rules="rules"
    :required="required"
    :inputClass="[row ? 'flex-row flex-wrap' : 'flex-col', 'flex gap-4 mt-4']"
    :inputContentClass="row ? 'flex flex-row flex-wrap' : 'flex flex-col'"
    :labelClass="labelClass"
  >
    <template #default="slotProps">
      <slot v-bind="slotProps" />
    </template>
  </form-input>
</template>

<script setup>
  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    modelValue: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      default: () => `radio-group-${Math.random().toString(36).slice(2)}`,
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
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
    color: {
      type: String,
      default: "primary",
    },
    size: {
      type: String,
      default: "md",
    },
    disabled: Boolean,
    row: Boolean,
  });

  const groupName = computed(() => props.name);

  provide("radio-group", {
    modelValue: computed(() => props.modelValue),
    updateModel: (value) => emit("update:modelValue", value),
    name: groupName,
    color: computed(() => props.color),
    size: computed(() => props.size),
    disabled: computed(() => props.disabled),
    error: computed(() => !!props.error),
  });
</script>

<style scoped lang="scss">
  .base-input {
    & input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    & input.error {
      border-color: red;
    }
  }

  label {
    display: block;
    margin-bottom: 4px;
  }
</style>
