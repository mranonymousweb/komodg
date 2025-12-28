<template>
  <div
    class="menu-item-8 flex items-center justify-between gap-10 bg-primary px-10 py-5 text-16 font-semibold text-white"
  >
    <div class="break-all">کد سفارش: {{ orderCode }}</div>
    <div v-if="payCode" class="break-all">کد پرداخت: {{ payCode }}</div>
    <div class="flex items-center justify-between gap-1">
      <div v-if="payDate" class="break-all">تاریخ پرداخت: {{ payDate }}</div>
      <base-btn
        variant="text"
        class="h-fit min-h-fit bg-transparent px-0"
        to="/panel/orders"
      >
        <nuxt-icon :name="icon" class="text-22 text-white" />
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * orderCode in the right of elements , order code
     */
    orderCode: {
      type: String,
      required: true,
    },

    /**
     * pay code from order
     */
    payCode: {
      type: String,
      default: "",
    },

    /**
     *
     */
    payDate: {
      type: String,
      default: "",
    },

    /**
     * icon for go to the back
     */
    icon: {
      type: String,
      default: "mdi:arrow-left",
    },
  });
</script>

<style scoped lang="scss">
  .white-image {
    filter: invert(1) brightness(2) !important;
  }

  .menu-item-8 {
    border-top-right-radius: 16px !important;
    border-top-left-radius: 16px !important;
    border: 2px var(--soft-white) solid !important;
  }
</style>
