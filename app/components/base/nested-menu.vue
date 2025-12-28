<template>
  <div ref="wrapper" class="!relative w-full">
    <div class="cursor-pointer" @click="toggleDropdown">
      <slot name="activator" />
    </div>

    <div v-if="showDropdown" class="absolute z-10 mt-1 w-full">
      <div
        v-if="displayItems?.length"
        v-bind="containerProps"
        class="max-h-[250px] overflow-auto"
      >
        <ul v-bind="wrapperProps">
          <li
            v-for="{ data, index } in list"
            :key="getItemValue(data)"
            class="relative mb-2 flex cursor-pointer select-none items-center justify-between gap-2 bg-black px-3 py-2 text-white"
            @click.stop="handleItemClick(data)"
            @mouseover="highlightedIndex = index"
          >
            <template v-if="hasChildren(data)">
              {{ getItemText(data) }}
              <nuxt-icon name="mdi:chevron-left" size="20" class="text-white" />
            </template>
            <nuxt-link
              v-else
              :to="data.url || data.to || '#'"
              class="h-full w-full"
            >
              {{ getItemText(data) }}
            </nuxt-link>
          </li>
        </ul>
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
      default: null,
    },
    itemChildren: {
      type: String,
      default: "children",
    },
  });

  // Refs
  const showDropdown = ref(false);
  const highlightedIndex = ref(-1);
  const wrapper = ref(null);
  const currentPath = ref([]);

  const currentLevel = computed(() => {
    if (currentPath.value.length === 0) {
      return props.items;
    }

    const lastParent = currentPath.value[currentPath.value.length - 1];

    return lastParent[props.itemChildren] || [];
  });

  const { items: filteredItems, searched } = useSearch(
    currentLevel,
    props.itemText,
  );

  const displayItems = computed(() => filteredItems.value);

  const { list, containerProps, wrapperProps } = useVirtualList(displayItems, {
    itemHeight: 48,
  });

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

  const hasChildren = (item) => {
    if (typeof item !== "object") return false;
    const children = item[props.itemChildren];

    return Array.isArray(children) && children.length > 0;
  };

  const handleItemClick = (item) => {
    if (hasChildren(item)) {
      currentPath.value.push(item);
      searched.value = "";
      highlightedIndex.value = -1;
    } else {
      selectItem(item);
    }
  };

  const selectItem = (item) => {
    const value = getItemValue(item);

    vModel.value = value;
    searched.value = "";
    showDropdown.value = false;
    currentPath.value = [];
  };

  const toggleDropdown = () => {
    showDropdown.value = !showDropdown.value;
    if (showDropdown.value) {
      highlightedIndex.value = -1;

      setTimeout(
        () => document.querySelector(".form-text-field input")?.focus(),
        0,
      );
    } else {
      currentPath.value = [];
    }
  };

  useClickOutside(wrapper, () => {
    showDropdown.value = false;
    highlightedIndex.value = -1;
    currentPath.value = [];
  });
</script>
