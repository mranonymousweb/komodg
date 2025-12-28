<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :hideDetails="hideDetails"
    :labelClass="labelClass"
    :inputClass="[
      'form-search-text-field-input',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
      contentClass,
    ]"
    class="relative p-0"
    :btnAttrs="btnAttrs"
    :btnText="btnText"
    :btnClass="btnClass"
    :isOuterBtn="isOuterBtn"
    :postfix="postfix"
    :postfixClass="postfixClass"
    :autocomplete="$attrs.autocomplete || 'off'"
    inputContentClass="flex items-center flex-col"
    @btnClick="$emit('btnClick')"
  >
    <div ref="wrapper" class="w-full">
      <form-text-field
        v-model="vModel"
        :placeholder="placeholder"
        variant="outlined"
        rounded="10px"
        iconClass="text-primary"
        appendIcon="mdi:search"
        hideDetails
        :loading="loading"
        class="flex-1"
        focus
      />

      <div
        v-if="showDropdown"
        class="absolute z-10 w-full overflow-auto rounded-12 border border-gray-200 bg-white shadow-lg"
      >
        <div
          v-if="products?.length"
          v-bind="containerProps"
          class="max-h-[250px] overflow-auto"
        >
          <ul v-bind="wrapperProps">
            <li
              v-for="item in list"
              :key="getItemValue(item.data)"
              class="flex cursor-pointer select-none flex-col gap-2 px-3 py-2"
              @mouseover="highlightedIndex = item.index"
            >
              <nuxt-link
                width="100%"
                :to="`/products/${item.data?.code}/${item.data?.slug}`"
                @click="clearSearchField"
              >
                <slot name="item" :item="item.data">
                  {{ getItemText(item.data) }}
                </slot>
              </nuxt-link>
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
</template>

<script setup>
  import { useVirtualList } from "@vueuse/core";
  import { useClickOutside } from "@/composables/click-outside";

  const vModel = defineModel({
    type: [String, Number, Object, Array],
    default: null,
  });

  const products = defineModel("products", {
    type: Array,
    default: () => [],
  });

  const props = defineProps({
    rules: {
      type: Array,
      default: () => [],
    },

    label: {
      type: String,
      default: "",
    },
    postfix: {
      type: String,
      default: "",
    },
    variant: {
      type: String,
      default: "filled",
    },
    height: {
      type: String,
      default: "unset",
    },
    width: {
      type: String,
      default: "unset",
    },
    hideDetails: {
      type: Boolean,
      default: false,
    },
    postfixClass: {
      type: String,
      default: "",
    },
    contentClass: {
      type: String,
      default: "",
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
    loading: {
      type: Boolean,
      default: false,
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

    rounded: {
      type: String,
      default: "12px",
    },
    required: {
      type: Boolean,
      default: false,
    },
    placeholder: {
      type: String,
      default: "",
    },
    emptyText: {
      type: String,
      default: "موردی برای نمایش وجود ندارد",
    },
    hideDetails: {
      type: Boolean,
      default: false,
    },
    itemHeight: {
      type: [Number, String],
      default: 66,
    },
  });

  const showDropdown = ref(false);
  const wrapper = ref(null);
  const highlightedIndex = ref(-1);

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

  const { list, containerProps, wrapperProps } = useVirtualList(products, {
    itemHeight: props.itemHeight,
  });

  watch(vModel, (val) => {
    if (val || val.length) {
      showDropdown.value = true;
      products.value = [];
    } else {
      showDropdown.value = false;
    }
  });

  const clearSearchField = () => {
    vModel.value = "";
    showDropdown.value = false;
    products.value = [];
  };

  useClickOutside(wrapper, () => {
    showDropdown.value = false;
    highlightedIndex.value = -1;
  });
</script>

<style lang="scss">
  .form-search-text-field-input {
    border-radius: v-bind(rounded) !important;
    background-color: v-bind(backgroundColor) !important;
    .form-text-field-input {
      input {
        height: v-bind(height) !important;
        width: v-bind(width) !important;
      }
    }
  }
  .dropdown-content {
    display: none;
    position: absolute;
    background-color: #f1f1f1;
    min-width: 160px;
    overflow: auto;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
    z-index: 1;
  }
  .show {
    display: block;
  }
</style>
