<template>
  <div
    class="section-title-2 mb-[20px] flex w-full flex-col items-center justify-center pb-[20px]"
    data-aos="fade-up"
    data-aos-duration="2000"
    data-aos-delay="200"
  >
    <h2
      class="gi-title font-manrope relative mb-[0] inline p-[0] text-[26px] font-semibold capitalize leading-[1] text-[#4b5966]"
    >
      {{ title }} <span class="text-[#5caf90]">{{ coloredTitle }}</span>
    </h2>
    <p
      class="mt-[15px] max-w-[400px] text-center text-[14px] leading-[23px] text-[#777]"
    >
      {{ subTitle }}
    </p>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    /**
     *
     */
    title: {
      type: String,
      default: "",
    },
    /**
     *
     */
    coloredTitle: {
      type: String,
      default: "",
    },
    /**
     *
     */
    subTitle: {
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
