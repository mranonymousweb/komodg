<template>
  <div>
    <section
      class="gi-deal-section wow fadeInUp py-[40px] max-[767px]:py-[30px]"
      data-wow-duration="2s"
    >
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap overflow-hidden px-[12px]">
          <div class="gi-deal-section w-full">
            <div class="gi-products">
              <div
                class="section-title relative z-[5] mb-[20px] flex justify-between pb-[20px] max-[767px]:flex-col"
                data-aos="fade-up"
                data-aos-duration="2000"
                data-aos-delay="200"
              >
                <div class="section-detail">
                  <h2
                    class="gi-title font-manrope relative mb-[0] inline p-[0] text-[25px] font-semibold capitalize leading-[1] text-[#4b5966] max-[991px]:text-[24px] max-[767px]:text-[22px] max-[575px]:text-[20px]"
                  >
                    روز <span class="text-primary">تخفیف</span></h2
                  >
                  <p
                    class="mt-[10px] max-w-[400px] text-[14px] leading-[18px] text-[#777]"
                    >صبر نکنید. زمان مناسب نخواهد آمد.
                  </p>
                </div>
                <div id="dealend" class="dealend-timer max-[767px]:mt-[15px]" />
              </div>
              <div>
                <base-swiper
                  :sizes="sizes"
                  :items="products"
                  :spaceBetween="16"
                  :autoPlayDelay="5000"
                >
                  <template #default="{ item }">
                    <product-item
                      :modelValue="item"
                      :rate="item?.rate"
                      :isLiked="item?.is_liked"
                      :isSale="item?.on_sale"
                      :category="item?.categories?.[0]?.title"
                      :title="item?.name"
                      :img="item?.image"
                      :imgHover="item?.hover"
                      :offerPrice="item?.offer_price"
                      :totalPrice="item?.offerPrice"
                      :createdAt="item.created_at"
                      :location="item.county?.name"
                      :slug="item?.slug"
                      :code="item?.code"
                      :desc="item?.product?.excerpt"
                      :saleDeadline="item?.default_variant?.date_to"
                      :saleStart="item?.default_variant?.date_from"
                      :price="
                        item?.variants?.[0]?.daily_rent_price || item?.price
                      "
                      :variant="item?.default_variant"
                    />
                  </template>
                </base-swiper>
                <!-- <base-swiper
                  :sizes="sizes"
                  :items="products"
                  :spaceBetween="16"
                  :autoPlayDelay="5000"
                >
                  <template #default="{ item }">
                    <elements-product-box-item-9
                      :title="item?.name"
                      :src="item?.image"
                      :desc="item?.desc"
                      :hoverSrc="item?.hover"
                      :offerPrice="item?.offer_price"
                      :price="item?.price"
                      :isSale="item?.on_sale"
                      :isButtons="true"
                      :color="item?.colors"
                      :rate="item?.rate"
                    />
                  </template>
                </base-swiper> -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  defineProps({
    products: {
      type: Array,
      default: () => [],
    },
    sizes: {
      type: Array,
      default: () => [],
    },
  });
</script>
