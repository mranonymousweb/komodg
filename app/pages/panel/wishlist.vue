<template>
  <div class="p-10 md:rounded-12 ">
    <user-dashboard-heading
      :hasIcon="false"
      hasBackBtnMobile
      class="md:mb-3"
      @goBack="goBack"
    />
    <base-divider />

    <base-grid
      v-if="loadingWishlist && !wishlists?.length"
      cols="1"
      sm="2"
      md="1"
      lg="3"
      xl="4"
      class="gap-5"
    >
      <base-skeleton
        v-for="i in 3"
        :key="i"
        width="100%"
        height="326px"
        class="mb-3 !rounded-12"
      />
    </base-grid>
    <base-grid
      v-else-if="wishlists?.length"
      cols="1"
      sm="2"
      md="1"
      lg="3"
      xl="4"
      class="gap-5"
    >
      <product-item
        v-for="(item, index) in wishlists"
        :key="index"
        :modelValue="item?.product"
        :rate="item?.product?.rate"
        :img="item?.product?.gallery?.[0]"
        :title="item?.product?.name"
        :category="item?.categories?.[0]?.title"
        :desc="item?.product?.excerpt"
        :totalPrice="item?.product?.default_variant?.sale_price"
        :price="
          item?.product?.variants?.[0]?.daily_rent_price || item?.product?.price
        "
        :is-sale="!item?.product?.default_variant?.quantity"
        :isLiked="item?.product?.is_liked"
        :variant="item?.product?.default_variant"
        :createdAt="item.product?.created_at"
        :location="item.product?.county?.name"
        :code="item?.product?.code"
        :slug="item?.product?.slug"
        :colors="item?.product?.colors?.[0]?.hex"
        @toggleWishlist="getUserWishlists"
      />
    </base-grid>
    <base-no-item v-else />
  </div>
</template>

<script setup>
  import { useWishlistApi } from "@/composables/models/wishlist/api";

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
  const { getUserWishlists, wishlists, loadingWishlist } = useWishlistApi();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const goBack = () => {
    router.go(-1);
  };

  ///// watchers /////

  ///// lifecycle /////
  getUserWishlists();
</script>
