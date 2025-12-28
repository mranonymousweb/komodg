<template>
    <product
      :products="products"
      :loading="loadingProduct"
      :sizes="sizes"
      class="w-full"
      @get="getUsersProducts"
    />
</template>

<script setup>
  ///// imports /////
  import { useProductApi } from "@/composables/models/product/api";

  definePageMeta({
    layout: "dashboard",
  });
  ///// page meta /////

  ///// props/emits /////

  ///// refs /////

  const { products, getUsersProducts, loadingProduct } = useProductApi();

  ///// composables/stores /////

  ///// computed /////

  ///// watchers /////

  ///// functions /////
  const sizes = {
    xs: "1",
    sm: "1",
    md: "2",
    lg: "3",
    xl: "4",
    "2xl": "5",
  };

  getUsersProducts();
  ///// lifecycle /////
</script>
