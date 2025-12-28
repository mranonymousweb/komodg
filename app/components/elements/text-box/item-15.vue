<template>
  <div
    class="gi-compare-col title-col relative mr-[-1px] block h-full w-[314px] min-w-[314px] border-[1px] border-r-[1px] border-solid border-[#eee] max-[1399px]:w-[280px] max-[1399px]:min-w-[280px] max-[991px]:w-[150px] max-[991px]:min-w-[150px]"
  >
    <div
      class="gi-compare-cell relative flex items-center border-b-[1px] border-solid border-[#eee] px-[15px] py-[10px]"
    >
      <div
        class="title flex h-full max-h-[221px] min-h-[221px] w-full items-center"
      >
        <h5 class="m-[0] text-[15px] font-semibold leading-[28px]">
          {{ getValue(items?.[0], itemKey) }}
        </h5>
      </div>
    </div>
    <div
      v-for="(item, index) in items.slice(1)"
      :key="index"
      class="gi-compare-cell relative flex h-16 items-center border-b-[1px] border-solid border-[#eee] px-[15px] py-[10px]"
    >
      <h5 class="m-[0] line-clamp-2 text-[15px] font-semibold">
        {{ getValue(item, itemKey) }}
      </h5>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    itemKey: {
      type: String,
      default: null,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const getValue = (item, key) => (key ? item?.[key] : item);

  ///// watchers /////

  ///// lifecycle /////
</script>
