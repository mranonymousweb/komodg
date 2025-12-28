<template>
  <div class="flex flex-col gap-2">
    <p class="mt-4 text-16 font-semibold text-dark-gray">
      {{ textTitle }}
    </p>

    <div v-for="(item, index) in items" :key="index">
      <p class="text-16 text-dark-gray">
        {{ item.name }}
      </p>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    textTitle: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
    },
  });
</script>
