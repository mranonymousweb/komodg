<template>
  <div
    class="mx-auto flex flex-wrap items-center justify-between min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
  >
    <div
      ref="filterEl"
      class="gi-pro-list-top mb-[30px] flex w-full items-center justify-between rounded-[5px] border-[1px] border-solid border-[#eee] text-[14px] lg:justify-start"
    >
      <elements-box-item-43 v-model="vModel.order" :sortedItems="sortedItems" />
      <button
        class="relative mx-[5px] block border-0 px-3 leading-[1] text-black lg:hidden"
        @click="emit('openFilter')"
      >
        <nuxt-icon name="mdi:filter" size="md" />
      </button>
    </div>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Object,
    default: () => {},
  });

  const emit = defineEmits(["openFilter"]);

  ///// props/emits /////
  const props = defineProps({
    filters: {
      type: [Array, Object],
      default: () => {},
    },
  });

  const filterEl = ref("");

  const sortedItems = computed(() =>
    props.filters?.sort_types
      ? Object.entries(props.filters?.sort_types)?.map(([key, value]) => ({
          text: value,
          value: key,
        }))
      : [],
  );
</script>
