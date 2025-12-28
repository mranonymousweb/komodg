<template>
  <div
    class="gi-facts-inner flex h-full flex-col items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] px-[15px] py-[30px] text-center"
  >
    <div class="gi-count">
      <span
        class="counter mb-[15px] text-[40px] font-extrabold text-[#ddd] max-[991px]:text-[38px] max-[767px]:text-[36px] max-[575px]:text-[32px]"
      >
        {{ title }}
      </span>
    </div>
    <div class="gi-facts-desc">
      <h4
        class="mb-[6px] text-[20px] font-semibold leading-[1.2] text-[#4b5966]"
      >
        {{ subTitle }}
      </h4>
      <p class="m-0 max-w-[250px] text-[14px] text-[#777]">
        {{ desc }}
      </p>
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
      default: "",
    },
    subTitle: {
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
