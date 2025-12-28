<template>
  <div
    class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
  >
    <base-row v-if="loading" class="w-full">
      <base-col cols="12" md="6" class="order-2 flex flex-col gap-4 md:order-1">
        <base-skeleton width="50%" height="40px" class="!rounded-12" />
        <base-skeleton height="" class="min-h-[100px] flex-1 !rounded-12" />
        <div class="flex items-center justify-center gap-4">
          <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
          <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
        </div>
      </base-col>
      <base-col
        cols="12"
        md="6"
        class="order-1 flex items-center justify-center md:order-2"
      >
        <base-skeleton width="250px" height="250px" class="!rounded-16" />
      </base-col>
    </base-row>
    <div v-else class="flex flex-wrap space-y-5">
      <div class="px-[12px] min-[768px]:w-full min-[1200px]:w-[50%]">
        <div class="gi-about-img">
          <img
            src="/tmp/common/about.png"
            class="img-struc w-full rounded-[5px] max-[1199px]:max-w-[600px] max-[199px]:mb-[30px]"
            alt="about"
          />
          <img src="/tmp/common/about-2.png" class="h-img" alt="about" />
          <img src="/tmp/common/about-3.png" class="h-img" alt="about" />
        </div>
      </div>
      <div class="px-[12px] min-[768px]:w-full min-[1200px]:w-[50%]">
        <div
          class="gi-about-detail flex h-full flex-col justify-center max-[1199px]:mt-[30px]"
        >
          <div class="section-title mb-[20px] flex flex-col pt-[0]">
            <h2
              class="font-manrope relative inline p-[0] text-[26px] font-semibold capitalize leading-[1] text-[#4b5966] text-primary"
            >
              {{ title }}
            </h2>
          </div>
          <div
            class="mb-[16px] text-[14px] font-normal text-[#777]"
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
    title: {
      type: String,
      default: "درباره ما",
    },
    desc: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
