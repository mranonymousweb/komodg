<template>
  <div>
    <product-form v-model="product" isEdit btnText="ویرایش آگهی" />
  </div>
</template>

<script setup>
  definePageMeta({
    middleware: "login",
  });

  const product = ref({});

  useHead(() => ({
    title: `ویرایش آگهی ${product.value?.name}`,
  }));
</script>
