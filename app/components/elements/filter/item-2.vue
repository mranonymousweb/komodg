<template>
  <base-skeleton v-if="loading" width="100%" height="40px" />

  <base-row
    v-else
    no-gutters
    class="h-[48px] w-full items-center justify-between rounded-[12px] bg-primary px-4 text-white"
  >
    <base-col cols="4" class="flex h-full items-center">
      <p class="m-0 p-0 text-20 font-semibold text-white">
        {{ vModel.title }}
      </p>
    </base-col>
    <base-col cols="3" class="relative">
      <base-menu v-model="vModel" class="flex justify-end">
        <template #activator>
          <div class="flex justify-end">
            <nuxt-icon
              name="base:sort-ascending"
              size="32"
              class="cursor-pointer"
            />
          </div>
        </template>
        <ul
          class="absolute -left-4 top-full z-10 mt-4 min-w-[200px] rounded-12 bg-white p-4 shadow-lg"
        >
          <li
            v-for="(item, index) in items"
            :key="index"
            @click="selectItem(item)"
          >
            <p
              class="my-2 cursor-pointer rounded-none border-t border-gray-300 bg-white p-0 p-2 text-16 text-black"
              :class="{
                'border-t-0': index === 0,
                'text-16 font-bold text-primary': vModel.title == item.title,
              }"
            >
              {{ item.title }}
            </p>
          </li>
        </ul>
      </base-menu>
    </base-col>
  </base-row>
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
  });

  const isOpen = ref(false);

  const selectItem = (item) => {
    // selectedFilter.value = item.value;
    vModel.value = item;
    isOpen.value = false;
  };
</script>
