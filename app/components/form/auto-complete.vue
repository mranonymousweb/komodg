<template>
  <div>
    <form-input
      :modelValue="vModel"
      :rules="rules"
      :required="required"
      :label="label"
      :labelClass="labelClass"
      :inputClass="inputClasses"
      :hideDetails="hideDetails"
      class="form-auto-complete"
      :btnAttrs="btnAttrs"
      :btnText="btnText"
      :btnClass="btnClass"
      :isOuterBtn="isOuterBtn"
      @btnClick="emit('btnClick')"
    >
      <div ref="wrapper" class="!relative w-full">
        <div class="flex items-center">
          <!-- Dropdown Trigger -->
          <div
            class="flex min-h-12 w-full cursor-pointer flex-wrap items-center gap-2 rounded-12 py-2 text-gray-900"
            @click="toggleDropdown"
          >
            <template v-if="multiple && chipsPosition === 'inside'">
              <span v-if="showChipsInside && vModel.length > 0">
                {{ vModel.length }} مورد انتخاب شد
              </span>
              <template v-else>
                <template v-for="(item, i) in vModel" :key="i">
                  <div v-if="i < 3" :class="chipClass">
                    <span class="wrap-anywhere line-clamp-1">
                      {{ getItemTextByValue(item) }}
                    </span>
                    <base-btn
                      v-if="multiple"
                      variant="icon"
                      icon="mdi:close"
                      :size="iconSize"
                      class="border-none bg-transparent px-0 text-gray-600 shadow-none hover:bg-transparent hover:text-red-500"
                      @click.stop="removeItem(item)"
                    />
                  </div>
                </template>
                <span
                  v-if="vModel.length > maxShowChips"
                  class="flex items-center text-sm text-gray-500"
                >
                  (+{{ vModel.length - maxShowChips }} مورد دیگر)
                </span>
              </template>
            </template>
            <template v-else>
              <span
                v-if="!multiple"
                class="wrap-anywhere !m-0 line-clamp-1 !p-0 text-product-text"
              >
                {{ displayText }}
              </span>
            </template>
          </div>

          <!-- Dropdown Icon -->
          <button
            type="button"
            class="flex h-full items-center justify-center"
            :class="iconClass"
            @click.stop="toggleDropdown"
          >
            <nuxt-icon
              :name="showDropdown ? 'mdi:chevron-up' : 'mdi:chevron-down'"
              size="20"
              class="text-gray-400 hover:text-gray-600"
            />
          </button>
        </div>

        <!-- Dropdown Menu -->
        <div
          v-if="showDropdown"
          class="absolute z-10 mt-1 w-full rounded-12 border border-gray-200 bg-white shadow-lg"
        >
          <!-- Search Input -->
          <div v-if="searchable" class="border-b border-gray-200 p-2">
            <form-text-field
              v-model="searched"
              placeholder="جستجو..."
              variant="outlined"
              rounded="10px"
              height="48px"
              hideDetails
              contentClass="!border-primary"
              focus
            />
          </div>

          <!-- Items List -->
          <div
            v-if="filteredItems?.length"
            v-bind="containerProps"
            class="max-h-[250px] overflow-auto"
          >
            <ul v-bind="wrapperProps">
              <li
                v-for="{ data, index } in list"
                :key="getItemValue(data)"
                class="relative flex cursor-pointer select-none items-center gap-2 px-3 py-2"
                :class="[
                  isChecked(getItemValue(data))
                    ? activeMultipleClass
                    : defaultMultipleClass,
                  highlightedIndex === index ? 'bg-indigo-100' : '',
                ]"
                @click="selectItem(data)"
                @mouseover="highlightedIndex = index"
              >
                <input
                  v-if="multiple"
                  type="checkbox"
                  class="wrap-anywhere !line-clamp-1 !max-h-4 !max-w-4 accent-primary"
                  :checked="isChecked(getItemValue(data))"
                  @change.prevent
                />
                {{ getItemText(data) }}
              </li>
            </ul>
          </div>
          <div
            v-else
            class="wrap-anywhere line-clamp-1 py-3 text-center text-gray-500"
          >
            {{ emptyText }}
          </div>
        </div>
      </div>
    </form-input>
    <div
      v-if="
        props.multiple && props.chipsPosition === 'bottom' && vModel?.length
      "
      class="mt-2 flex flex-wrap gap-2"
    >
      <div v-for="(item, i) in vModel" :key="i" :class="chipClass">
        <span class="wrap-anywhere !m-0 line-clamp-1 !p-0">
          {{ getItemTextByValue(item) }}
        </span>
        <base-btn
          variant="icon"
          :size="iconSize"
          icon="mdi:close"
          class="border-none bg-transparent px-0 text-gray-600 shadow-none hover:bg-transparent hover:text-red-500"
          @click.stop="removeItem(item)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
  import { useVirtualList } from "@vueuse/core";
  import { useSearch } from "@/composables/search";
  import { useClickOutside } from "@/composables/click-outside";

  // Define model
  const vModel = defineModel({
    type: [String, Number, Object, Array],
    default: null,
  });

  const emit = defineEmits(["btnClick"]);

  const props = defineProps({
    multiple: { type: Boolean, default: false },
    searchable: { type: Boolean, default: false },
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
      default: null,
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
    height: {
      type: String,
      default: "unset",
    },
    rounded: {
      type: String,
      default: "12px",
    },
    activeMultipleClass: {
      type: String,
      default:
        "text-indigo-700 bg-indigo-200 hover:text-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-opacity-50 transition",
    },
    defaultMultipleClass: {
      type: String,
      default: " hover:bg-indigo-200/20",
    },
    iconClass: {
      type: String,
      default: "12px",
    },
    label: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    placeholder: {
      type: String,
      default: "",
    },
    emptyText: {
      type: String,
      default: "موردی برای نمایش وجود ندارد",
    },
    iconSize: {
      type: String,
      default: "30px",
    },
    maxShowChips: {
      type: Number,
      default: 3,
    },
    chipClass: {
      type: String,
      default:
        "bg-primary/10 text-dark-gray rounded-8 flex items-center gap-1 px-2  h-8 !w-fit max-h-fit py-1 text-14",
    },
    showChipsInside: {
      type: Boolean,
      default: false,
    },
    hideDetails: {
      type: Boolean,
      default: false,
    },
    chipsPosition: {
      type: String,
      default: "inside",
      validator: (val) => ["inside", "bottom"].includes(val),
    },
    initValue: {
      type: [String, Number, Object, Array],
      default: null,
    },
    btnText: {
      type: String,
      default: "",
    },
    btnClass: {
      type: String,
      default: "",
    },

    btnAttrs: {
      type: Object,
      default: () => ({}),
    },
    isOuterBtn: {
      type: Boolean,
      default: false,
    },
  });

  // Refs
  const showDropdown = ref(false);
  const highlightedIndex = ref(-1);
  const wrapper = ref(null);

  // Computed
  const inputClasses = computed(() => [
    "form-auto-complete-input",
    props.class,
    {
      "form-filled": props.variant === "filled",
      "form-outlined": props.variant === "outlined",
      "focus-within:border-primary":
        props.variant === "outlined" && !props.disabled,
    },
  ]);

  const displayText = computed(() => {
    if (!vModel.value || vModel.value.length === 0) {
      return props.placeholder ?? "";
    }

    if (props.multiple) {
      return vModel.value.map(getItemTextByValue).join(", ");
    } else {
      return getItemTextByValue(vModel.value) ?? props.placeholder ?? "";
    }
  });

  const { items: filteredItems, searched } = useSearch(
    computed(() => props.items),
    props.itemText,
  );

  const { list, containerProps, wrapperProps, scrollTo } = useVirtualList(
    filteredItems,
    { itemHeight: 48 },
  );

  const getItemText = (item) => {
    return typeof item === "object" ? item[props.itemText] : item;
  };

  const getItemValue = (item) => {
    if (item == null) return item;
    if (typeof item === "object") {
      return props.itemValue ? item[props.itemValue] : item;
    }

    return item;
  };

  const getItemTextByValue = (value) => {
    const key = typeof value === "object" ? getItemValue(value) : value;
    const found = (props.items || []).find((i) => getItemValue(i) === key);

    if (found) return getItemText(found);

    if (typeof value === "object") return getItemText(value);

    return props.placeholder ?? "";
  };

  const isChecked = (candidate) => {
    const candidateVal = getItemValue(candidate);

    return props.multiple
      ? Array.isArray(vModel.value) &&
          vModel.value.some((s) => getItemValue(s) === candidateVal)
      : vModel.value != null && getItemValue(vModel.value) === candidateVal;
  };

  const selectItem = (item) => {
    const value = getItemValue(item);

    if (props.multiple) {
      const newVal = Array.isArray(vModel.value) ? [...vModel.value] : [];

      const existsIndex = newVal.findIndex(
        (v) => getItemValue(v) === getItemValue(item),
      );

      if (existsIndex !== -1) {
        newVal.splice(existsIndex, 1);
      } else {
        newVal.push(item);
      }

      vModel.value = newVal;
      searched.value = "";
    } else {
      vModel.value = value;
      searched.value = "";
      showDropdown.value = false;
    }
  };

  const removeItem = (item) => {
    if (props.multiple) {
      vModel.value = vModel.value.filter(
        (v) => getItemValue(v) !== getItemValue(item),
      );
    } else {
      vModel.value = null;
    }
  };

  const toggleDropdown = () => {
    showDropdown.value = !showDropdown.value;
    if (showDropdown.value) {
      highlightedIndex.value = -1;
      setTimeout(
        () => document.querySelector(".form-text-field input")?.focus(),
        0,
      );
    }
  };

  // Keyboard navigation
  const handleKeydown = (e) => {
    if (!showDropdown.value) return;
    const maxIndex = filteredItems.value.length - 1;
    if (maxIndex < 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      highlightedIndex.value =
        highlightedIndex.value >= maxIndex ? 0 : highlightedIndex.value + 1;
      scrollTo(highlightedIndex.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      highlightedIndex.value =
        highlightedIndex.value <= 0 ? maxIndex : highlightedIndex.value - 1;
      scrollTo(highlightedIndex.value);
    } else if (e.key === "Enter" && highlightedIndex.value >= 0) {
      e.preventDefault();
      selectItem(filteredItems.value[highlightedIndex.value]);
    }
  };

  onMounted(() => {
    window.addEventListener("keydown", handleKeydown);
    if (props.initValue !== null && vModel.value === null) {
      vModel.value = props.initValue;
    }
  });

  onBeforeUnmount(() => {
    window.removeEventListener("keydown", handleKeydown);
  });

  // Click outside handler
  useClickOutside(wrapper, () => {
    showDropdown.value = false;
    highlightedIndex.value = -1;
  });
</script>

<style lang="scss">
  .form-auto-complete {
    direction: rtl;

    &-input {
      border-radius: v-bind(rounded) !important;
      background-color: v-bind(backgroundColor) !important;
      font-size: 14px;
      height: v-bind(height) !important;
    }
  }
</style>
