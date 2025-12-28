<template>
  <div>
    <section
      class="gi-offer-section overflow-hidden py-[40px] max-[767px]:py-[30px]"
    >
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div
          class="gi-all-product-content wow fadeInUp w-full"
          data-wow-delay=".8s"
        >
          <div class="w-full px-[12px]">
            <div class="section-title mb-[0] pb-[15px]">
              <div class="section-detail">
                <h2
                  class="gi-title font-manrope relative mb-[0] inline p-[0] text-[25px] font-semibold capitalize leading-[1] tracking-[0.01rem] text-[#4b5966] max-[991px]:text-[24px] max-[767px]:text-[22px] max-[575px]:text-[20px]"
                >
                  پر <span class="text-primary">فروش ها</span>
                </h2>
              </div>
            </div>
          </div>
          <base-swiper
            :sizes="sizes"
            :items="bestSales"
            :spaceBetween="4"
            :autoPlayDelay="5000"
          >
            <template #default="{ item }">
              <elements-product-box-item-10
                :title="item.title"
                :img="item?.image"
                :name="item?.name"
                :isSale="item?.on_sale"
                :offerPrice="item?.offer_price"
                :price="item.price"
                :slug="item.slug"
                :code="item.code"
              />
            </template>
          </base-swiper>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  defineProps({
    bestSales: {
      type: Array,
      default: () => [],
    },
    sizes: {
      type: Array,
      default: () => [],
    },
  });
</script>
