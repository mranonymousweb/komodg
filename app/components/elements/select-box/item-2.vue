<template>
  <base-skeleton v-if="loading" class="h-full w-full" />
  <div
    v-else
    class="cursor-pointer overflow-hidden rounded-16 transition-all"
    :class="[
      isSelected ? 'border-2 border-primary' : 'border-2 border-light-gray-2',
      isSelected ? 'bg-primary' : 'bg-gray-100',
    ]"
    @click="handleClick"
  >
    <div
      class="rounded-xl p-3 text-center"
      :class="isSelected ? 'text-white' : 'text-dark-gray'"
    >
      <p :class="titleClass">
        {{ formatDatetime(date, " D jMMMM jYYYY") }}
      </p>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["selectItem"]);

  const props = defineProps({
    titleClass: {
      type: String,
      default: "text-xs font-normal",
    },
    date: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    isSelected: {
      type: Boolean,
      default: false,
    },
  });

  const handleClick = () => {
    emit("selectItem", !props.isSelected);
  };
</script>
