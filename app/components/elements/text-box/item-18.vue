<template>
  <div>
    <div
      class="mb-3 flex justify-between gap-x-2 border-b border-gray-200 py-[2px] pb-3 text-12 text-dark-gray md:text-14"
    >
      <span>{{ title }}</span>
      <span>{{ subTitle }}</span>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    title: {
      type: String,
      required: true,
    },
    subTitle: {
      type: String,
      required: true,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
