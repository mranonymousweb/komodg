<template>
  <form-search-text-field
    v-model="search"
    v-model:products="products"
    appendIcon="mdi:magnify"
    placeholder="جستجو محصولات..."
    :loading="loadingProduct"
    rounded="8px"
    backgroundColor="white"
    hideDetails="true"
    width="100%"
    height="46px"
    class="w-full flex-col"
    @iconClick="onSearch"
    @keyup.enter="onSearch"
  >
    <template #item="{ item }">
      <div noGutters class="flex w-full items-center">
        <base-img
          imgClass="flex justify-end items-end grow-0 rounded-6"
          height="50px"
          width="50px"
          cover
          :src="item.gallery[0]"
          aspectRatio="1/1"
        />
        <div class="mr-2 flex grow justify-between gap-1 text-sm text-gray-800">
          <b>
            {{ item?.default_variant?.full_title }}
          </b>
          <span class="mt-1 text-14 text-primary">
            <b>{{ formatNumber(item?.default_variant?.price) }}</b>
            <small class="mr-1 text-10 text-product-text">تومان</small>
          </span>
        </div>
      </div>
    </template>
  </form-search-text-field>
</template>

<script setup>
  ///// imports /////
  import { useProductApi } from "@/composables/models/product/api";

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const route = useRoute();
  const router = useRouter();
  const search = ref(route.query?.search || "");

  ///// composables/stores /////

  const { products, getFilterProducts, loadingProduct } = useProductApi();

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////

  const onSearch = () => {
    if (!search.value.length) return router.push({ path: "/products" });
    router.push(`/products?search=${search.value}`);
  };

  watch(search, (newVal) => {
    if (newVal.length) {
      getFilterProduct(newVal);
    }
  });

  const getFilterProduct = debounce(async (productName) => {
    const params = queryPrepare({
      product_name: productName,
    });

    await getFilterProducts(params);
  }, 1000);
</script>
