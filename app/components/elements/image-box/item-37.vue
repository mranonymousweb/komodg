<template>
  <div
    class="w-full px-[12px] py-[12px] min-[576px]:w-[50%] min-[992px]:w-[25%]"
    data-aos="fade-up"
    data-aos-duration="2000"
    data-aos-delay="600"
  >
    <div
      class="gi-ser-inner ease nh-[#fff] flex h-full cursor-pointer flex-col items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] p-[30px] text-center transition-all delay-[0s] duration-[0.3s]"
    >
      <div class="gi-service-image mb-[15px]">
        <base-img
          :src="img"
          class="fi text-[40px] leading-[0] text-[#5caf90]"
          :aspect-ratio="1 / 1"
          width="100px"
        />
      </div>
      <div class="gi-service-desc">
        <h3
          class="font-Poppins mb-[10px] text-[18px] font-medium leading-[1.2] tracking-[0.6px] text-[#4b5966] max-[575px]:text-[16px]"
        >
          {{ title }}
        </h3>
        <p
          class="m-[0] text-[14px] font-light leading-[1.5] tracking-[0.5px] text-[#777]"
        >
          {{ subTitle }}
        </p>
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
    title: {
      type: String,
      default: "",
    },
    subTitle: {
      type: String,
      default: "",
    },
    img: {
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
