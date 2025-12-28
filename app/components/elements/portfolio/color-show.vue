<template>
  <div class="mt-8 flex flex-col gap-2">
    <p class="text-16 font-semibold text-dark-gray">
      <base-skeleton v-if="loading" width="100px" height="16px" />
      <span v-else>رنگ</span>
    </p>

    <div v-if="loading" class="flex gap-2">
      <base-skeleton
        v-for="n in 5"
        :key="n"
        width="32px"
        height="32px"
        class="rounded-full"
      />
    </div>

    <div v-else class="flex gap-2">
      <div
        v-for="(item, index) in colors"
        :key="index"
        class="h-8 w-8 rounded-full"
        :style="{ backgroundColor: item.name }"
      />
    </div>
  </div>
</template>

<script setup>
  defineProps({
    colors: {
      type: Array,
      default: () => [],
    },
  });

  const loading = ref(true);

  setTimeout(() => {
    loading.value = false;
  }, 2000);
</script>
