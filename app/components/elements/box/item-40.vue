<template>
  <div
    class="modal-content quickview-modal relative rounded-[5px] bg-[#fff] p-[30px] max-[360px]:p-[15px]"
  >
    <button
      type="button"
      class="gi-close-modal qty_close absolute right-[10px] top-[10px] leading-[18px] max-[420px]:right-[5px] max-[420px]:top-[5px]"
      @click="close"
    >
      <nuxt-icon name="mdi:close" />
    </button>
    <div class="modal-body mx-[-12px] max-[767px]:mx-[0]">
      <div class="flex w-full flex-wrap">
        <div class="w-full px-[12px] max-[767px]:px-[0] min-[768px]:w-[41.66%]">
          <div
            class="single-pro-img single-pro-img-no-sidebar h-full overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee]"
          >
            <div class="single-product-scroll h-full">
              <div
                class="single-slide zoom-image-hover flex h-full items-center"
              >
                <base-img
                  :src="img"
                  :acpect-ratio="1 / 1"
                  max-height="250px"
                  class="img-responsive h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          class="w-full px-[12px] max-[767px]:mt-[30px] max-[767px]:px-[0] min-[768px]:w-[58.33%]"
        >
          <div class="quickview-pro-content">
            <h5
              class="gi-quick-title mb-[15px] block text-[22px] font-medium leading-[1.5] text-[#4b5966] max-[991px]:text-[20px]"
            >
              {{ title }}
            </h5>
            <div class="gi-quickview-rating mb-[15px] flex">
              <form-rating v-model="rating" hideDetails disabled />
            </div>
            <div
              class="gi-quickview-desc mb-[10px] text-[15px] font-light leading-[24px] text-[#777]"
              v-html="desc"
            />
            <div
              class="gi-quickview-price flex items-center pb-[10px] pt-[5px]"
            >
              <span class="new-price text-[22px] font-bold text-[#4b5966]">
                {{ totalPrice }} تومان
              </span>
              <span
                class="old-price ml-[10px] text-[18px] text-[#777] line-through"
                >{{ mrtPrice }} تومان</span
              >
            </div>
            <div class="gi-pro-variation mt-[5px]">
              <elements-text-box-item-5
                v-model="selectedWeight"
                :items="weightItems"
              />
              <elements-buttons-item-6 :isbuttons="false" />
            </div>
          </div>
        </div>
      </div>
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
  const emit = defineEmits(["close"]);

  const props = defineProps({
    img: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "",
    },

    totalPrice: {
      type: [String, Number],
      default: "",
    },

    mrtPrice: {
      type: [String, Number],
      default: "",
    },

    desc: {
      type: String,
      default: "",
    },
  });

  ///// refs /////
  /* eslint-disable */
  const selectedWeight = ref(props.weightItems?.[0]);

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const close = () => {
    emit("close");
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
