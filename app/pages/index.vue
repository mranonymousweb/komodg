<template>
  <div>
    <banner-slider class="w-full" :banners="pages?.slider?.slides" :sizes="1" />
    <index-category
      class="w-full"
      :categories="pages?.categories"
      :sizes="sizes"
    />
    <!-- <collection-section class="w-full" /> -->
    <index-arrivals
      class="w-full px-4"
      :products="pages?.latestProducts?.slice(0, 8)"
    />
    <!-- <banner-main
      class="w-full"
      :src="pages?.mainBanner?.image"
      :url="pages?.mainBanner?.url"
    /> -->
    <!-- <trend
      class="w-full"
      :items="pages?.trendProducts"
      :sizes="sizes"
      text2="پربازدیدترین ها"
    />
    <trend
      class="w-full"
      :items="pages?.favoriteProducts"
      :sizes="sizes"
      text2="محبوب‌ترین ها"
    />
    <trend
      class="w-full"
      :items="pages?.bestSellersProducts"
      :sizes="sizes"
      text2="پرفروش‌ترین ها"
    /> -->

    <user-best-sellers
      :items="pages?.bestSellers"
      :sizes="sizes"
      text2="جدیدترین فروشگاه ها"
    />
    <!-- <banner-collection class="w-full" :banners="pages?.collectionBanners" /> -->
  </div>
</template>

<script setup>
  import { usePageApi } from "@/composables/models/page/api";

  const { getLandingProducts, pages } = usePageApi();

  const sizes = {
    xs: "1",
    sm: "2",
    md: "3",
    lg: "4",
    xl: "5",
    "2xl": "7",
  };

  await getLandingProducts();
</script>
