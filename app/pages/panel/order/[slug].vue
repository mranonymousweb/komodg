<template>
  <div class="p-10 md:rounded-12 ">
    <user-dashboard-heading
      :hasIcon="false"
      hasBackBtnMobile
      class="md:mb-3"
      @goBack="goBack"
    />
    <base-divider />
    <div v-if="loadingOrder && !order?.variations?.length" class="flex gap-4">
      <base-skeleton
        v-for="i in 3"
        :key="i"
        width="100%"
        height="326px"
        class="mb-3 !rounded-12"
      />
    </div>
    <base-grid
      v-else-if="order?.variations?.length"
      cols="1"
      sm="2"
      md="1"
      lg="3"
      class="gap-5"
    >
      <product-item
        v-for="(item, index) in order?.variations"
        :key="index"
        :modelValue="item?.product"
        :rate="item?.product?.rate"
        :img="item?.product?.image"
        :imgHover="item?.product?.hover || item?.product?.image"
        :title="item?.product?.name"
        :category="item?.categories?.[0]?.title"
        :desc="item?.product?.excerpt"
        :totalPrice="item?.product?.default_variant?.sale_price"
        :price="item?.price"
        :productCount="item?.count"
        :is-sale="!item?.product?.default_variant?.quantity"
        :isLiked="item?.product?.is_liked"
        :variant="item?.product?.default_variant"
        :createdAt="item.product?.created_at"
        :location="item.product?.county?.name"
        :isButtons="false"
        :code="item?.product?.code"
        :slug="item?.product?.slug"
        :status="order?.status"
        @update:modelValue="
          (value) => {
            item.product = value;
          }
        "
      />
    </base-grid>
    <base-no-item v-else />
  </div>
</template>

<script setup>
  import { useOrderApi } from "@/composables/models/order/api";

  ///// imports /////

  ///// page meta /////
  definePageMeta({
    layout: "dashboard",
    middleware: "dashboard",
  });

  const router = useRouter();

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const { getOrder, order, loadingOrder } = useOrderApi();
  const route = useRoute();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const goBack = () => {
    router.go(-1);
  };

  ///// watchers /////

  ///// lifecycle /////
  getOrder(route?.params?.slug);
</script>
