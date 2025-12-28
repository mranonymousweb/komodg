<template>
  <div id="gi-spt-nav-vendor" class="tab-single-pane">
    <div class="gi-single-pro-tab-moreinfo">
      <div class="gi-product-vendor">
        <div class="gi-vendor-info mb-[15px] flex flex-row">
          <span>
            <img
              :src="img"
              alt="vendor"
              class="ml-[15px] w-[80px] border-[1px] border-solid border-[#eee]"
            />
          </span>
          <div>
            <h5 class="text-[15px] font-semibold text-[#4b5966]">
              {{ fullName }}
            </h5>
            <p
              class="font-Poppins text-[14px] font-normal leading-[28px] text-[#777]"
            >
              محصولات : {{ products }}
            </p>
            <p
              class="font-Poppins text-[14px] font-normal leading-[28px] text-[#777]"
            >
              فروش : {{ sales }}
            </p>
          </div>
        </div>
        <div class="gi-detail">
          <ul class="mb-[15px] list-inside pl-[24px]">
            <li
              v-for="(item, index) in items"
              :key="index"
              class="mb-[4px] list-disc text-[15px] text-[#777] max-[575px]:mb-[10px]"
            >
              <span
                class="ml-[25px] inline-block min-w-[150px] text-[15px] font-medium tracking-[0.02rem] text-[#4b5966] max-[575px]:w-full"
                >{{ item?.property }} :</span
              >
              {{ item?.value }}
            </li>
          </ul>
          <div
            class="font-Poppins text-[14px] font-normal leading-[28px] tracking-[0.02rem] text-[#777]"
            v-html="desc"
          />
        </div>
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
      default: "",
    },
    fullName: {
      type: String,
      default: "",
    },
    products: {
      type: String,
      default: "",
    },
    sales: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
