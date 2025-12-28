<template>
  <div
    class="add-more-item flex h-full flex-row rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#f8f8fb] p-[15px]"
  >
    <a
      :href="link"
      class="gi-btn-2 absolute right-[5px] top-[5px] rounded-[5px] bg-primary px-[10px] py-[5px] text-center text-[14px] font-medium text-[#fff] opacity-[0] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
      >+</a
    >
    <div class="add-more-img relative mr-[15px]">
      <img
        :src="img"
        alt="product"
        class="w-[75px] rounded-[5px] border-[1px] border-solid border-[#eee]"
      />
    </div>
    <div class="add-more-info flex flex-col">
      <h5
        class="font-Poppins mb-[6px] block text-[13px] font-medium capitalize leading-[20px] tracking-[0.85px] text-[#777]"
      >
        {{ title }}
      </h5>
      <span class="gi-pro-rating mb-[5px]">
        <form-rating v-model="rating" hideDetails disabled />
      </span>
      <span class="gi-price">
        <span class="new-price text-[15px]"
          >{{ formatNumber(totalPrice) }} تومان</span
        >
        <span class="old-price ml-[5px] text-[14px] text-[#777] line-through"
          >{{ formatNumber(mrtPrice) }} تومان</span
        >
      </span>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const rating = defineModel("rating", {
    type: Number,
    default: 0,
  });

  ///// props/emits /////
  defineProps({
    img: {
      type: String,
      default: "",
    },
    link: {
      type: String,
      default: "",
    },
    /**
     *
     */
    title: {
      type: String,
      default: "",
    },
    mrtPrice: {
      type: [String, Number],
      default: "",
    },
    totalPrice: {
      type: [String, Number],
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
