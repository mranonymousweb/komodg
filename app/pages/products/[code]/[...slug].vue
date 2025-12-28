<template>
  <div class="px-4 sm:px-10 lg:px-20">
    <elements-box-item-39 :breadcrumbs="breadcrumbs" />
    <section class="gi-single-product">
      <product-single
        :modelValue="product"
        :loading="loadingProduct"
        @update:modelValue="(value) => (product = value)"
      />
    </section>
    <section
      v-if="relatedProducts.length"
      class="gi-related-product gi-new-product py-[40px] max-[767px]:py-[30px]"
    >
      <div
        class="mx-auto flex flex-col flex-wrap items-center justify-center min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex flex-wrap overflow-hidden">
          <div class="gi-new-prod-section px-[12px]">
            <div class="gi-products">
              <elements-title-box-item-10
                title="محصولات"
                coloredTitle="مرتبط"
                subTitle="مجموعه محصولات برتر را مرور کنید"
              />
            </div>
          </div>
        </div>
      </div>
      <div v-if="loadingProduct" class="flex gap-3">
        <base-skeleton
          v-for="i in 3"
          :key="i"
          height="300px"
          class="flex-1 !rounded-12"
        />
      </div>

      <base-swiper v-else :items="relatedProducts" :sizes="productSizes">
        <template #default="{ item }">
          <product-item
            :modelValue="item"
            :rate="item?.rate"
            :img="item?.gallery[0]"
            :imgHover="item?.gallery[0] || item?.gallery[0]"
            :title="item?.name"
            :category="item?.categories?.[0]?.title"
            :desc="item?.excerpt"
            :totalPrice="item?.default_variant?.sale_price"
            :price="item?.default_variant?.price"
            :is-sale="item?.default_variant?.sale_price"
            :isLiked="item?.is_liked"
            :variant="item?.default_variant"
            :createdAt="item.created_at"
            :location="item.county?.name"
            :code="item?.code"
            :slug="item?.slug"
            @update:modelValue="(value) => (item.product = value)"
          />
        </template>
      </base-swiper>
    </section>
  </div>
</template>

<script setup>
  import { useProductApi } from "@/composables/models/product/api";

  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const route = useRoute();

  const routeSlug = Array.isArray(route.params.slug)
    ? route.params.slug[0]
    : route.params.slug;

  const {
    showProduct,
    product,
    loadingProduct,
    getRelatedProduct,
    relatedProducts,
  } = useProductApi();

  const breadcrumbs = computed(() => {
    const home = [
      {
        title: "خانه",
        to: "/",
      },
      {
        title: "محصولات",
        to: "/products",
      },
    ];

    const breadcrumb = product.value?.breadcrumbs?.map((item) => {
      return {
        title: item.title,
        to: item.url,
      };
    });

    if (!breadcrumb) return home;

    return [...home, ...breadcrumb];
  });

  const productSizes = ref({
    xs: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
    "2xl": 4,
  });

  const updateLike = (isLiked) => {
    product.value = {
      ...product.value,
      is_liked: isLiked,
    };
  };

  provide("update:like", updateLike);

  const response = await showProduct(route.params.code);
  if (!response?.data?.slug)
    await navigateTo("/", {
      redirectCode: 301,
      replace: true,
    });
  else if (response.data.slug !== routeSlug)
    await navigateTo(`/products/${response.data.code}/${response.data.slug}`, {
      redirectCode: 301,
      replace: true,
    });

  getRelatedProduct(routeSlug);
</script>
