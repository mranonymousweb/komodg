<template>
  <div>
    <section class="gi-offer-section overflow-hidden">
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[720px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap">
          <div
            class="gi-all-product-content wow fadeInUp mb-[40px] w-full"
            data-wow-delay=".4s"
          >
            <div class="w-full px-[12px]">
              <div class="section-title mb-[0] pb-[15px]">
                <div class="section-detail">
                  <h2
                    class="gi-title font-manrope relative mb-[0] inline p-[0] text-[25px] font-semibold capitalize leading-[1] tracking-[0.01rem] text-[#4b5966] max-[991px]:text-[24px] max-[767px]:text-[22px] max-[575px]:text-[20px]"
                  >
                    {{ text1 }} <span class="text-primary">{{ text2 }}</span>
                  </h2>
                </div>
              </div>
            </div>
            <base-swiper
              :sizes="sizes"
              :items="items"
              :spaceBetween="4"
              :autoPlayDelay="5000"
            >
              <template #default="{ item }">
                <nuxt-link :to="`/profile/${item.code}`">
                  <div class="overflow-hidden rounded-6 border border-gray-200">
                    <base-img :src="item.avatar" class="w-full" />
                    <div class="my-2 text-center">
                      {{ item.full_name }}
                    </div>
                  </div>
                </nuxt-link>
              </template>
            </base-swiper>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    sizes: {
      type: Array,
      default: () => [],
    },
    text1: {
      type: String,
      default: "",
    },
    text2: {
      type: String,
      default: "",
    },
  });
</script>
