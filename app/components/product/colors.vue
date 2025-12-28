<template>
  <div
    class="ml-1 w-[100px] cursor-pointer rounded-12 p-2"
    :class="isSelected ? 'border !border-black' : 'border border-gray-300'"
    @click="changeBorderColor"
  >
    <div class="flex items-center gap-2">
      <div
        class="h-6 w-6 rounded-8"
        :style="{ backgroundColor: variation.hex }"
      />
      <div class="flex-1">
        {{ variation?.title }}
      </div>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["changeBorder"]);

  const props = defineProps({
    isSelected: {
      type: Boolean,
      default: false,
    },
    variation: {
      type: Object,
      default: () => ({}),
    },
  });

  // const colorValue = computed(() => {
  //   return (
  //     props.variations?.find((value) => value?.attribute_name === "رنگ") || {}
  //   );
  // });

  const changeBorderColor = () => {
    emit("changeBorder", props.variation.id, props.variation);
  };
</script>

<style lang="scss" scoped></style>
