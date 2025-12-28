<template>
  <div v-if="loading || (!loading && products?.length)">
    <div class="px-4">
      <elements-heading-item-1
        title="محصولات مشابه"
        titleClass="'text-16 font-extra-bold'"
      />
      <base-swiper
        :items="products"
        :loading="loading"
        :spaceBetween="$display.xs ? 5 : 20"
        grow
        :hasPaginate="false"
        :sizes="sizes"
        class="pb-8"
        base-swiper
      >
        <template #default="{ item }">
          <base-skeleton v-if="loading" width="100%" height="300px" />
          <elements-product-box-item-7
            v-else
            :loading="!!loading"
            :title="item?.name"
            :price="item?.price"
            :offerPrice="item?.offer_price"
            :src="item?.image"
            :rate="item?.rate"
            :isHoverCard="false"
            :onSale="item?.on_sale"
            :slug="item?.slug"
            :code="item?.code"
            width="100%"
            class="d-flex align-center expand flex-1 justify-center"
            :colors="item?.colors"
            :quantity="item?.default_variant?.quantity"
          />
        </template>
      </base-swiper>
    </div>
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
      default: () => [5, 4, 4, 3, 2, 1, 1],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });
</script>

<style lang="scss" scoped></style>
