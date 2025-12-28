<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :labelClass="labelClass"
    :inputClass="[
      'form-select-input',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
    ]"
    class="form-text-field"
  >
    <div class="relative w-full">
      <select
        v-model="vModel"
        class="w-full px-3 py-3 text-gray-900 focus:outline-none"
        :class="[
          noBackground
            ? 'bg-transparent'
            : $attrs.disabled
              ? 'bg-dark-gray text-light-gray'
              : `bg-${backgroundColor}`,
        ]"
        :placeholder="placeholder"
        :disabled="$attrs.disabled"
        v-bind="$attrs"
      >
        <option
          v-for="(item, index) in items"
          :key="index"
          :value="getItemValue(item)"
        >
          {{ getItemText(item) }}
        </option>
      </select>
    </div>
  </form-input>
</template>

<script setup>
  // const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    items: {
      type: Array,
      required: true,
    },
    itemText: {
      type: String,
      default: "text",
    },
    itemValue: {
      type: String,
      default: "value",
    },
    label: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    placeholder: {
      type: String,
      default: "",
    },
    noBackground: {
      type: Boolean,
      default: false,
    },
    backgroundColor: {
      type: String,
      default: "base-200",
    },
    labelClass: {
      type: String,
      default: "text-gray-600 text-right",
    },
    // density: {
    //   type: String,
    //   default: "compact",
    // },
    variant: {
      type: String,
      default: "filled",
    },
    height: {
      type: String,
      default: "unset",
    },
    rounded: {
      type: String,
      default: "12px",
    },
  });

  const getItemText = (item) => {
    return typeof item === "object" ? item[props.itemText] : item;
  };

  const getItemValue = (item) => {
    return typeof item === "object" ? item[props.itemValue] : item;
  };
</script>

<style lang="scss">
  .form-select-input {
    border-radius: v-bind(rounded) !important;
    input {
      height: v-bind(height) !important;
      width: 100%;
    }
  }
</style>
