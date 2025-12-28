<template>
  <nuxt-link :to="url">
    <section class="gi-banner py-[40px] max-[767px]:py-[30px]">
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap px-[12px]">
          <div class="w-full">
            <div
              class="relative h-[600px] w-full overflow-hidden max-[1199px]:h-full"
            >
              <base-img :src="src" width="100%" height="100%" contain />

              <!-- :style="{ backgroundImage: `url(${banner.image})` }"
              <div
                class="gi-bnr-detail h-full py-[80px] px-[100px] max-[991px]:p-[50px] max-[420px]:p-[15px] flex flex-col justify-center items-end text-right relative"
              >
                <div class="gi-bnr-info">
                  <h3
                    class="mt-[15px] mb-[15px] text-[#fff] leading-[1.2] font-semibold text-[1.75rem] max-[991px]:text-[20px] max-[767px]:text-[16px] max-[767px]:mt-[5px]"
                  >
                    30% تخفیف <span class="text-[#fff] font-normal" />
                  </h3>
                  <h2
                    class="text-[50px] max-[1399px]:text-[38px] max-[1199px]:text-[30px] max-[991px]:text-[28px] max-[767px]:text-[20px] max-[480px]:text-[18px] font-bold text-[#fff] leading-[65px] max-[1199px]:leading-[40px] max-[991px]:leading-[35px] max-[767px]:leading-[27px] max-[480px]:leading-[25px] z-[2] relative"
                  >
                    آخرین کلکسیون <br />اختصاصی تابستانه
                  </h2>
                  <a
                    href="shop-left-sidebar-col-3.html"
                    class="gi-btn-2 mt-[15px] transition-all duration-[0.3s] ease-in-out overflow-hidden text-center relative py-[5px] max-[767px]:py-[6px] px-[10px] max-[767px]:px-[10px] bg-primary text-[#fff] border-[0] text-[14px] max-[767px]:text-[13px] tracking-[0] font-medium inline-flex items-center hover:bg-[#4b5966] hover:text-[#fff]"
                  >
                    الان خرید کنید.
                  </a>
                </div> -->
            </div>
          </div>
        </div>
      </div>
    </section>
  </nuxt-link>
</template>

<script setup>
  defineProps({
    src: {
      type: String,
      default: "",
    },

    url: {
      type: String,
      default: "",
    },
  });
</script>
