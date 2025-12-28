<template>
  <div
    class="flex gap-[10px] rounded-8 border-[.5px] border-dark-gray/50 p-2 transition-all duration-200 ease-in-out hover:border-[1px] hover:border-dark-gray"
  >
    <div>
      <base-img :src="img" :aspect-ratio="1 / 1" width="40px" height="40px" />
    </div>
    <div class="flex flex-1 flex-col justify-between gap-4 text-dark-gray">
      <div class="line-clamp-1 text-14/17 font-bold">{{ title }}</div>
      <div class="flex justify-between text-12/12">
        <span>{{ price }}</span>
        <span>{{ category }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    img: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    price: {
      type: [String, Number],
      required: true,
    },
    category: {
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
