<template>
  <div
    class="mt-5 flex w-full justify-between rounded-12 border border-gray-200 px-4 py-4"
  >
    <p>ارسال به {{ name }} {{ lastName }}</p>
    <p> {{ address }} </p>
  </div>
</template>

<script setup>
  defineProps({
    name: {
      type: String,
      default: "",
    },

    lastName: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss" scoped></style>
