<template>
  <div>
    <template v-for="(item, index) in itemValue" :key="index">
      <div v-if="item.value?.title" class="mb-2">
        <span class="text-16 font-normal"> {{ item.attribute?.name }} </span>

        <span class="text-16 font-normal">
          {{ item.value?.title || "-" }}
        </span>
      </div>
    </template>
  </div>
</template>

<script setup>
  defineProps({
    itemValue: {
      type: Array,
      default: () => [],
    },
  });
</script>
