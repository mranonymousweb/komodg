<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :hint="hint"
    :labelClass="labelClass"
    :inputClass="[
      'form-auto-select-text-tag',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
    ]"
  >
    <div class="relative w-full">
      <input
        v-model="inputValue"
        type="text"
        class="w-full px-3 text-gray-900"
        :class="[
          noBackground
            ? 'bg-transparent'
            : $attrs.disabled
              ? 'bg-dark-gray text-light-gray'
              : `bg-${backgroundColor}`,
          density === 'compact' ? 'sm:text h-8' : 'h-10',
        ]"
        :placeholder="placeholder"
        :disabled="$attrs.disabled"
        :autofocus="focus"
        v-bind="$attrs"
        @input="filterItems"
        @keydown.down.prevent="moveDown"
        @keydown.up.prevent="moveUp"
        @keydown.enter.prevent="selectHighlighted"
        @blur="handleBlur"
        @click="toggleDropdown"
      />
    </div>
  </form-input>
  <!-- Selected Tags -->
  <base-row v-if="loading">
    <base-col
      v-for="(item, index) in 3"
      :key="index"
      cols="12"
      sm="6"
      md="6"
      lg="4"
      xl="4"
      class="w-full p-1"
    >
      <base-skeleton height="35px" contentClass="w-full rounded-10" />
    </base-col>
  </base-row>
  <div v-else class="mx-2 flex flex-wrap items-center gap-2">
    <span
      v-for="item in vModel"
      :key="item"
      class="flex h-8 items-center gap-1 rounded-8 bg-primary/10 px-2 py-1 text-14 text-dark-gray"
    >
      <elements-chip-item-1
        titleCLass="flex items-center  wrap-anywhere"
        :title="item"
        :item="item"
        icon="mdi:close"
        iconSize="15"
        @removeItem="removeSelected"
      />
    </span>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: [Array],
    default: () => [],
  });

  defineProps({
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
      default: "white",
    },
    focus: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
    density: {
      type: String,
      default: "compact",
    },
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
    label: {
      type: String,
      default: "",
    },
    rules: {
      type: Array,
      default: () => [],
    },
    required: {
      type: Boolean,
      default: false,
    },
    hint: {
      type: String,
      default: "",
    },
    modelValue: {
      type: [String, Number, Object],
      default: "",
    },
  });

  const highlightedIndex = ref(-1);
  const inputValue = ref("");

  const selectItem = (item) => {
    const trimmed = item.trim();
    if (!trimmed) return;

    const alreadyExists = vModel.value.includes(trimmed);

    if (alreadyExists) {
      inputValue.value = "";

      return;
    }

    inputValue.value = "";
    highlightedIndex.value = -1;
    if (trimmed.length >= 150) {
      showErrorMessage(640);

      return;
    }

    vModel.value = [...vModel.value, trimmed];
  };

  const removeSelected = (valueToRemove) => {
    vModel.value = vModel.value.filter((val) => val != valueToRemove);
  };

  const selectHighlighted = () => {
    selectItem(inputValue.value);
  };
</script>

<style lang="scss">
  .form-auto-select-text-tag {
    border-radius: v-bind(rounded) !important;
    background-color: v-bind(backgroundColor) !important;

    input {
      height: v-bind(height) !important;
      width: 100%;
      &::placeholder {
        color: v-bind(placeholderColor) !important;
        font-size: v-bind(placeholderSize) !important;
        font-weight: v-bind(placeholderWeight) !important;
      }
    }
  }
</style>
