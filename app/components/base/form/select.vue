<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :hideDetails="hideDetails"
    :labelClass="labelClass"
    :inputClass="[
      'mistaken-select-field-input',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
      contentClass,
    ]"
    inputContentClass="flex items-center  relative !w-[200px] "
    :postfix="postfix"
    :postfixClass="postfixClass"
  >
    <div
      ref="dropdownRef"
      class="flex !h-full w-full cursor-pointer items-center justify-between"
      :class="[
        noBackground
          ? 'bg-transparent'
          : $attrs.disabled
            ? 'bg-gray-200'
            : backgroundColor,
        density === 'compact' ? 'sm:text h-8' : 'h-10',
      ]"
      @click.stop="toggleDropdown"
    >
      <span :class="mergedTextClass">
        {{ selectedText || placeholder }}
      </span>
      <nuxt-icon
        :name="showDropdown ? 'mdi:chevron-up' : 'mdi:chevron-down'"
        size="20"
        class="mx-2 text-gray-400 hover:text-gray-600"
      />
    </div>

    <!-- Dropdown -->
    <ul
      v-if="showDropdown && props.items?.length"
      class="absolute left-0 top-full z-10 mt-2 max-h-60 w-full overflow-auto rounded-lg border border-gray-100 bg-white"
    >
      <li
        v-for="item in props.items"
        :key="getItemValue(item)"
        :class="mergedItemClass(item)"
        @click="selectItem(item)"
      >
        {{ getItemText(item) }}
      </li>
    </ul>
  </form-input>
</template>

<script setup>
  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    modelValue: {
      type: [String, Number, Object],
      default: null,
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
      default: "value",
    },
    noBackground: {
      type: Boolean,
      default: false,
    },
    hideDetails: {
      type: Boolean,
      default: true,
    },
    backgroundColor: {
      type: String,
      default: "white",
    },
    density: {
      type: String,
      default: "compact",
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right ",
    },
    variant: {
      type: String,
      default: "filled",
    },

    placeholder: {
      type: String,
      default: "یک گزینه انتخاب کنید",
    },
    textClass: {
      type: String,
      default: "",
    },
    activeColor: {
      type: String,
      default: "primary",
    },
    contentClass: {
      type: String,
      default: "",
    },
    postfix: {
      type: String,
      default: "",
    },
    postfixClass: {
      type: String,
      default: "",
    },
  });

  const vModel = computed({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", val),
  });

  const dropdownRef = ref(null);
  const showDropdown = ref(false);
  const selectedText = ref("");
  let previouslySelected = null;

  const mergedTextClass = computed(() =>
    twMerge(
      selectedText.value ? "text-gray-900" : "text-gray-400",
      props.textClass,
    ),
  );

  const mergedItemClass = (item) => {
    const isActive = getItemValue(item) === vModel.value;

    const baseClass =
      "relative !h-full cursor-pointer select-none px-3 py-2 text-gray-900";

    const hoverClass = `hover:bg-${props.activeColor}/20 hover:text-${props.activeColor} hover:font-semibold`;

    const activeClass = isActive
      ? `bg-${props.activeColor}/50 text-gray-2 font-semibold`
      : "";

    return twMerge(baseClass, hoverClass, activeClass, props.textClass);
  };

  const getItemText = (item) =>
    typeof item === "object" ? item[props.itemText] : item;

  const getItemValue = (item) =>
    typeof item === "object" ? item[props.itemValue] : item;

  const selectItem = (item) => {
    const val = getItemValue(item);
    vModel.value = val;
    selectedText.value = getItemText(item);
    previouslySelected = val;
    showDropdown.value = false;
  };

  const setItem = (newValue) => {
    if (!Array.isArray(props.items)) return;
    const item = props.items.find((item) => getItemValue(item) === newValue);
    selectedText.value = item ? getItemText(item) : "";
  };

  const toggleDropdown = () => {
    previouslySelected = vModel.value;
    showDropdown.value = !showDropdown.value;
  };

  const handleClickOutside = (e) => {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
      showDropdown.value = false;
      setItem(previouslySelected);
    }
  };

  onMounted(() => {
    document.addEventListener("click", handleClickOutside);
    setItem(vModel.value);
  });

  onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
  });

  watch(vModel, setItem, { immediate: true });
  watch(
    () => props.items,
    () => setItem(vModel.value),
    { immediate: true },
  );
</script>

<style lang="scss">
  .mistaken-select-field-input {
    border-radius: 12px !important;
    height: 40px !important;
    background-color: v-bind(backgroundColor) !important;
  }
</style>
