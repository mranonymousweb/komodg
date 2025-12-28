<template>
  <div class="flex w-full items-center justify-start justify-between">
    <div class="relative flex h-[50px] leading-[1.5]">
      <base-form-select
        v-model="vModel"
        :items="sortedItems"
        activeColor="primary"
        textClass="text-gray-600"
        :noBackground="noBackground"
        :placeholder="placeholder"
      />
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: [Object, String],
    default: () => {},
  });

  ///// props/emits /////

  defineProps({
    sortedItems: {
      type: Array,
      default: () => [],
    },
    noBackground: {
      type: Boolean,
      default: true,
    },
    placeholder: {
      type: String,
      default: "مرتب سازی بر اساس",
    },
  });
</script>
