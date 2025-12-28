<template>
  <div
    class="section-title-2 mb-[20px] flex w-full flex-col items-center justify-center pb-[20px]"
  >
    <h2
      class="gi-title font-manrope relative mb-[0] inline p-[0] text-[26px] font-semibold capitalize leading-[1] text-[#4b5966] text-primary"
    >
      {{ title }}
    </h2>
    <div
      class="mt-[15px] max-w-[400px] text-center text-[14px] leading-[23px] text-[#777]"
      v-html="desc"
    />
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
      default: "",
    },
    desc: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
