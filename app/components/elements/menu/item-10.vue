<template>
  <div class="relative">
    <base-skeleton v-if="loading" width="100%" height="40px" />
    <base-menu v-else v-model="vModel" class="relative w-full">
      <template #activator>
        <button
          class="flex h-[40px] w-full items-center justify-between rounded-12 bg-primary px-4 py-2 text-center text-12 font-semibold text-white sm:text-14"
          @click="toggleDropdown"
        >
          {{ vModel.title ? vModel.title : title }}
          <nuxt-icon name="mdi:chevron-down" size="20" />
        </button>
      </template>
      <ul
        class="absolute left-0 top-full z-10 mt-2 w-full space-y-2 rounded-12 bg-white p-4 shadow-lg"
      >
        <li
          v-for="(item, index) in items"
          :key="index"
          @click="selectItem(item, index)"
        >
          <p
            class="text-gray m-0 block cursor-pointer border-t border-gray-300 p-0 pb-1 pt-3 text-14"
            :class="{
              'border-t-0': index === 0,
              'text-16 text-primary': vModel[itemKey] == item[itemKey],
            }"
          >
            {{ item.title }}
          </p>
        </li>
      </ul>
    </base-menu>
  </div>
</template>

<script setup>
  import { ref } from "vue";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  defineProps({
    items: {
      type: Array,
      required: true,
    },

    loading: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },
    itemKey: {
      type: String,
      default: "",
    },
  });

  const isOpen = ref(false);
  const selectedIndex = ref(null);

  // const toggleDropdown = () => {
  //   isOpen.value = !isOpen.value;
  // };

  const selectItem = (item, index) => {
    selectedIndex.value = index;
    vModel.value = item;
    isOpen.value = false;
  };
</script>
