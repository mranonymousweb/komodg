<template>
  <div class="md:rounded-12  md:p-10">
    <user-dashboard-heading
      :hasIcon="true"
      hasBackBtnMobile
      title="لیست  آگهی های من"
      class="md:mb-3"
      @goBack="goBack"
    />
    <base-divider />
    <base-skeleton
      v-if="loading"
      width="100%"
      height="600px"
      contentClass=" rounded-12 "
    />
    <section v-else class="gi-deal-section wow fadeInUp">
      <div
        class="flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap overflow-hidden md:px-[12px]">
          <div class="gi-deal-section w-full">
            <div class="gi-products">
              <div>
                <base-grid cols="1" sm="1" md="1" lg="2" xl="3" class="gap-6">
                  <div
                    v-for="(product, index) in products"
                    :key="product?.id || index"
                  >
                    <product-item
                      :model-value="product"
                      :img="product?.gallery?.[0]"
                      :isSale="product?.on_sale"
                      :title="product?.name"
                      :categories="product?.categories"
                      :desc="product?.desc"
                      :totalPrice="product?.default_variant?.sale_price"
                      :price="
                        product?.variants?.[0]?.daily_rent_price ||
                        product?.price
                      "
                      :createdAt="product.created_at"
                      :location="product.county?.name"
                      :variant="product?.default_variant"
                      :rate="product?.rate"
                      :offerPrice="product?.offer_price"
                      :code="product?.code"
                      :slug="product?.slug"
                      :status="product?.status"
                      :colors="product?.colors?.[0]?.hex"
                      hasBtn
                      @update:model-value="updateProduct($event, index)"
                      @get="() => emit('get')"
                    />
                  </div>
                </base-grid>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <base-no-item v-if="!products.length && !loading" />
  </div>
</template>

<script setup>
  const emit = defineEmits(["update:products", "get"]);

  const props = defineProps({
    products: {
      type: Array,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  function updateProduct(newValue, index) {
    const newProducts = [...props.products];
    newProducts[index] = newValue;
    emit("update:products", newProducts);
  }
</script>
