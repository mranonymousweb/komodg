<template>
  <div class="home-page p-4 !pt-0 lg:p-16">
    <div class="relative">
      <elements-box-item-39 :breadcrumbs="breadcrumbs" />
      <product-categories :categories="page?.child_categories" />

      <base-row no-gutters class="justify-between">
        <base-col md="3" class="hidden lg:block">
          <product-filters v-model="filters" :filters="filterProducts" />
        </base-col>
        <base-col lg="9" cols="12">
          <section class="gi-shop relative">
            <product-sort
              v-model="filters"
              :filters="filterProducts"
              @openFilter="isShowFilter = true"
            />
          </section>

          <section>
            <div v-if="loadingProduct" class="flex gap-4">
              <base-skeleton
                v-for="i in 3"
                :key="i"
                width="100%"
                height="326px"
                class="mb-3 !rounded-12"
              />
            </div>

            <div v-else-if="products?.length">
              <base-grid cols="1" sm="2" md="2" lg="3" xl="4" class="gap-5">
                <product-item
                  v-for="(product, index) in products"
                  :key="index"
                  :modelValue="product"
                  :rate="product?.rate"
                  :img="product?.gallery[0]"
                  :imgHover="
                    typeof (product?.hover || product?.gallery[0]) == 'string'
                      ? product?.hover || product?.gallery[0]
                      : null
                  "
                  :title="product?.name"
                  :desc="product?.excerpt"
                  :totalPrice="product?.default_variant?.sale_price"
                  :price="
                    product?.variants?.[0]?.daily_rent_price || item?.price
                  "
                  :is-sale="!product?.default_variant?.quantity"
                  :isLiked="product?.is_liked"
                  :variant="product?.default_variant"
                  :createdAt="product.created_at"
                  :location="product.county?.name"
                  :code="product?.code"
                  :slug="product?.slug"
                  :colors="product?.colors?.[0]?.hex"
                  :idx="index"
                />
              </base-grid>
              <div class="flex justify-center">
                <base-pagination
                  :modelValue="productsPage"
                  :totalPages="productsPagesLength"
                  class="mx-auto mt-6"
                  @update:modelValue="
                    (page) => {
                      productsPage = page;
                      fetchProducts();
                    }
                  "
                />
              </div>
            </div>

            <base-no-item v-else />
          </section>
        </base-col>
      </base-row>
      <div class="block lg:hidden">
        <div
          v-if="isShowFilter"
          class="fixed inset-0 z-40 bg-black/50"
          @click="isShowFilter = false"
        />

        <div
          class="fixed left-0 top-[90px] z-50 h-[calc(100vh-90px)] w-[80%] max-w-[300px] transform bg-white p-4 shadow-lg transition-transform duration-300 ease-in-out"
          :class="isShowFilter ? 'translate-x-0' : '-translate-x-full'"
        >
          <div
            class="gi-menu-title flex items-center justify-between border-b border-gray-200 pb-2"
          >
            <h3 class="menu_title text-lg font-semibold text-gray-700">
              فیلترها
            </h3>
            <button
              class="rounded-full p-2 text-gray-600 hover:bg-gray-100"
              @click="isShowFilter = false"
            >
              ✕
            </button>
          </div>
          <div class="scroll h-[70vh] max-h-[70vh] overflow-y-auto pr-2 pt-2">
            <product-filters
              v-model="filters"
              :filters="filterProducts"
              class=""
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { usePageApi } from "@/composables/models/page/api";
  import { useProductApi } from "@/composables/models/product/api";
  import { useRoute } from "vue-router";

  const route = useRoute();

  const {
    products,
    getFilterProducts,
    getFilterDataPage,
    productsPagesLength,
    productsPage,
    loadingProduct,
    filterProducts,
  } = useProductApi();

  const { getProductsCategory, page } = usePageApi();
  const useCounty = useCountyStore();

  const filters = ref({
    order: route.query?.order || "newest",
    categories: [],
    attributes: [],
    ...(useCounty.selectedCounty?.id
      ? { county_id: useCounty.selectedCounty?.id }
      : {}),
  });

  const search = ref(null);
  const isShowFilter = ref(false);

  const breadcrumbs = computed(() => [
    {
      title: "خانه",
      to: "/",
    },
    {
      title: "محصولات",
      to: "/products",
    },
    ...(page.value?.breadcrumbs?.map((item) => ({
      title: item.title,
      to: `${item.url || ""}`,
    })) || []),
  ]);

  const categoryUrl = computed(() =>
    route.params.categories && route.params.categories[0] !== "products"
      ? `/${route.params.categories.join("/")}`
      : undefined,
  );

  const fetchProductsHandler = async () => {
    // const categories = filters.value.categories.reduce(
    //   (acc, id, index) => ({
    //     ...acc,
    //     [`categories[${index}]`]: id,
    //   }),
    //   {},
    // );

    const attributes = filters.value.attributes.reduce(
      (acc, id, index) => ({
        ...acc,
        [`attributes[${index}]`]: id,
      }),
      {},
    );

    const params = queryPrepare({
      order: filters.value.order,
      // ...categories,
      ...attributes,
      category_url: categoryUrl.value,
      product_name: search.value,
      county_id: filters.value.county_id,
      max_price: +filters.value.max_price,
      min_price: +filters.value.min_price,
      page: productsPage.value,
      per_page: products.value?.per_page,
    });

    await getFilterProducts(params);
  };

  const fetchProducts = debounce(fetchProductsHandler, 800);

  watch(
    () => filters.value,
    () => {
      fetchProducts();
    },
    { deep: true },
  );

  watch(
    () => route.query,
    async (newVal, oldVal) => {
      search.value = newVal.search;
      if (!newVal.search || newVal.search === oldVal?.search) return;
      await fetchProducts();
      getProductsCategory(categoryUrl.value);
      getFilterDataPage({
        category_url: categoryUrl.value,
      });
    },
  );

  watch(
    () => useCounty.selectedCounty?.id,
    (newVal) => (filters.value.county_id = newVal),
  );

  await fetchProductsHandler();
  getProductsCategory(categoryUrl.value);
  getFilterDataPage({
    category_url: categoryUrl.value,
  });
</script>
