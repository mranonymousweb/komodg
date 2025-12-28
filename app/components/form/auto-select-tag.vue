<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :labelClass="labelClass"
    :hint="hint"
    :inputClass="[
      'form-auto-select-input',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
    ]"
  >
    <div class="relative h-[48px] w-full">
      <input
        v-model="inputValue"
        type="text"
        :required="required"
        :rules="rules"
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
        @focus="showDropdown = true"
        @keydown.down.prevent="moveDown"
        @keydown.up.prevent="moveUp"
        @keydown.enter.prevent="selectHighlighted"
        @blur="handleBlur"
      />

      <button
        type="button"
        class="absolute left-0 top-2"
        :class="iconClass"
        @click="toggleDropdown"
      >
        <nuxt-icon
          :name="showDropdown ? 'mdi:chevron-up' : 'mdi:chevron-down'"
          size="20"
          class="text-gray-400 hover:text-gray-600"
        />
      </button>

      <ul
        v-if="showDropdown && filteredItems?.length"
        class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-12 bg-white py-1 shadow-lg"
      >
        <li
          v-for="(item, index) in filteredItems"
          :key="getItemValue(item)"
          class="relative mb-2 cursor-pointer select-none px-3 py-2"
          :class="[
            index === highlightedIndex
              ? 'bg-primary text-white'
              : isSelected(item)
                ? 'bg-primary text-white'
                : 'text-gray-900 hover:bg-primary/10',
          ]"
          @click="selectItem(item)"
          @mouseover="highlightedIndex = index"
        >
          {{ getItemText(item) }}
        </li>
      </ul>
    </div>
  </form-input>
  <div class="mx-2 flex flex-wrap items-center gap-2">
    <span
      v-for="item in vModel"
      :key="item"
      class="flex h-8 items-center gap-1 rounded-8 bg-primary/10 px-2 py-1 text-14 text-dark-gray"
    >
      <elements-chip-item-1
        titleCLass="flex items-center wrap-anywhere"
        :title="item[itemText]"
        :item="item[itemValue]"
        icon="mdi-close"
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

  const props = defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    itemText: {
      type: String,
      default: "text",
    },
    itemValue: {
      type: String,
      default: "id",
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
      default: "white",
    },
    focus: {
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
    iconClass: {
      type: String,
      default: "",
    },
    label: {
      type: String,
      default: "",
    },
    hint: {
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
    modelValue: {
      type: [String, Number, Object],
      default: "",
    },
  });

  const showDropdown = ref(false);
  const highlightedIndex = ref(-1);
  const inputValue = ref("");

  // Get text/value from item based on props configuration
  const getItemText = (item) =>
    typeof item === "object" ? item[props.itemText] : item;

  const getItemValue = (item) =>
    typeof item === "object" ? item[props.itemValue] : item;

  // Filter items based on input
  const filteredItems = computed(() => {
    if (!inputValue.value) return props?.items;

    return props.items.filter((item) =>
      getItemText(item).toLowerCase().includes(inputValue.value.toLowerCase()),
    );
  });

  const filterItems = () => {
    showDropdown.value = true;
    highlightedIndex.value = -1;
  };

  const isSelected = (item) => {
    const value = getItemValue(item);

    return vModel.value?.some?.(
      (selected) => selected[props.itemValue] === value,
    );
  };

  const selectItem = (item) => {
    const value = getItemValue(item);
    const text = getItemText(item);

    const alreadySelected = vModel.value?.some?.(
      (selected) => selected[props.itemValue] === value,
    );

    if (!alreadySelected) {
      vModel.value = [
        ...(vModel.value || []),
        { [props.itemValue]: value, [props.itemText]: text },
      ];
    }

    inputValue.value = "";
    showDropdown.value = false;
    highlightedIndex.value = -1;
  };

  const removeSelected = (valueToRemove) => {
    vModel.value = vModel.value.filter(
      (val) => val[props.itemValue] !== valueToRemove,
    );
  };

  const handleBlur = () => {
    setTimeout(() => {
      showDropdown.value = false;
    }, 200);
  };

  const moveDown = () => {
    if (highlightedIndex.value < filteredItems.value.length - 1) {
      highlightedIndex.value++;
    }
  };

  const moveUp = () => {
    if (highlightedIndex.value > 0) {
      highlightedIndex.value--;
    }
  };

  const selectHighlighted = () => {
    if (
      highlightedIndex.value >= 0 &&
      highlightedIndex.value < filteredItems.value.length
    ) {
      selectItem(filteredItems.value[highlightedIndex.value]);
    }
  };

  const toggleDropdown = () => {
    showDropdown.value = !showDropdown.value;
  };
</script>

<style lang="scss">
  .form-auto-select-input {
    border-radius: v-bind(rounded) !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: v-bind(backgroundColor) !important;
    input {
      height: v-bind(height) !important;
      width: 100%;
    }
  }
</style>
