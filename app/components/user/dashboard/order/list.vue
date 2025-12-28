<template>
  <div
    class="background-linear buy-history-list rounded-bottom relative z-1 flex max-h-[calc(100vh-150px)] flex-col overflow-y-hidden border-white px-10 py-14"
  >
    <div v-if="loading && !items?.length">
      <base-skeleton
        v-for="i in 5"
        :key="i"
        width="100%"
        height="40px"
        class="mb-3 !rounded-12"
      />
    </div>
    <elements-table-item-2
      v-else-if="items?.length"
      :headers="headers"
      :items="items"
      class="scroll ltr overflow-y-auto"
    >
      <template #orderSerial="{ row }">
        {{ row.code }}
      </template>
      <template #date="{ row }">
        {{ formatDatetime(row.created_at, "HH:mm jYYYY/jMM/jDD") }}
      </template>
      <template #price="{ row }">
        <span class="icon relative">
          {{ new Intl.NumberFormat().format(row.total_price) }} تومان
        </span>
      </template>
      <template #status="{ row }">
        {{ row?.status }}
      </template>
      <template #detailBtn="{ row }">
        <base-btn
          class="button h-12 w-full rounded-16 bg-secondary text-white"
          :to="`/panel/orders/${row.id}`"
        >
          جزئیات سفارش
        </base-btn>
      </template>
    </elements-table-item-2>
    <base-no-item v-else class="pb-10 md:pb-0" />
  </div>
</template>

<script setup>
  defineProps({
    items: {
      type: Array,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const headers = ref([
    { title: "کد سفارش", value: "orderSerial" },
    { title: "تاریخ ثبت", value: "date" },
    { title: "مبلغ", value: "price", type: "price" },
    { title: "وضعیت", value: "status" },
    { titel: "", value: "detailBtn" },
  ]);
</script>

<style lang="scss" scoped>
  .buy-history-list {
    border: 2px var(--soft-white) solid !important;
  }
</style>
