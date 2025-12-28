<template>
  <div>
    <product-form />
  </div>
</template>

<script setup>
  definePageMeta({
    middleware: "login",
  });

  useSeoMeta({
    title: "ایجاد آگهی",
  });
</script>
