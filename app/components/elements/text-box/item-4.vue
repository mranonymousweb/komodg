<template>
  <base-skeleton
    v-if="loading"
    class="absolute inset-0 z-10 h-full w-full rounded-24"
  />
  <div
    v-else
    class="rounded-24 bg-[linear-gradient(261.12deg,_rgba(241,245,252,0.7)_2.59%,_rgba(241,245,252,0.3)_95.75%)] px-6 pb-[42px] pt-10 md:px-12 md:pb-[91px] lg:w-full"
  >
    <p class="text-16 font-bold text-dark-gray md:text-20">{{ title }}</p>
    <base-grid cols="1" class="background-card mt-7 w-full">
      <ul
        class="grid list-inside grid-cols-1 gap-4 gap-y-[44px] sm:grid-cols-2 md:grid-cols-3 lg:gap-x-[104px]"
      >
        <li
          v-for="(item, index) in items"
          :key="index"
          class="list-disc text-14"
        >
          {{ item }}
        </li>
      </ul>
    </base-grid>
  </div>
</template>

<script setup>
  import { ref, defineProps } from "vue";

  defineProps({
    title: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
    },
  });

  const loading = ref(true);

  setTimeout(() => {
    loading.value = false;
  }, 2000);
</script>
