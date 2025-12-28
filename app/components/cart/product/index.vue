<template>
  <section class="gi-new-product py-[40px] max-[767px]:py-[30px]">
    <div
      class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
    >
      <div class="mb-[-24px] flex w-full flex-wrap overflow-hidden">
        <div class="gi-new-prod-section w-full">
          <div class="gi-products">
            <div
              class="section-title-2 mb-[20px] flex w-full flex-col items-center justify-center pb-[20px]"
              data-aos="fade-up"
              data-aos-duration="2000"
              data-aos-delay="200"
            >
              <h2
                class="gi-title font-manrope relative mb-[0] inline p-[0] text-[26px] font-semibold capitalize leading-[1] text-[#4b5966]"
              >
                جدیدترین <span class="text-[#5caf90]">محصولات </span>
              </h2>
              <p
                class="mt-[15px] max-w-[400px] text-center text-[14px] leading-[23px] text-[#777]"
              >
                مروری درمجموعه ایی از برترین محصولات
              </p>
            </div>
            <div>
              <base-swiper
                :sizes="sizes"
                :items="products"
                :spaceBetween="16"
                :hasPagination="$display.smAndDown"
                :autoPlayDelay="5000"
                :loading="loadingProduct"
              >
                <template #default="{ item }">
                  <product-item
                    :modelValue="item"
                    :rate="item.rate"
                    :isSale="item?.on_sale"
                    :category="item?.categories?.[0]?.title"
                    :title="item?.name"
                    :img="item?.image"
                    :imgHover="item?.hover"
                    :totalPrice="item?.offerPrice"
                    :slug="item?.slug"
                    :code="item?.code"
                    :desc="item?.product?.excerpt"
                    :createdAt="item.created_at"
                    :location="item.county?.name"
                    :price="
                      item?.variants?.[0]?.daily_rent_price || item?.price
                    "
                    :variant="item?.default_variant"
                  />
                </template>
              </base-swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { useProductApi } from "@/composables/models/product/api";

  ///// imports /////
  const { getProducts, products, loadingProduct } = useProductApi();

  const sizes = {
    xs: "1",
    sm: "1",
    md: "3",
    lg: "4",
    xl: "5",
    "2xl": "5",
  };
  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////

  getProducts();
</script>
