<template>
  <div class="wallet-transaction">
    <div v-if="loadingTransaction && !transactions.length">
      <base-skeleton
        v-for="i in 5"
        :key="i"
        width="100%"
        height="40px"
        class="mb-2 !rounded-12"
      />
    </div>
    <elements-table-item-2
      v-else-if="transactions.length"
      :headers="headers"
      :items="transactions"
      class="width-dashboard scroll overflow-y-auto"
    >
      <template #serial="{ row }">
        <span class="break-all"> {{ row?.code || "-" }}</span>
      </template>
      <template #date="{ row }">
        {{ formatDatetime(row?.created_at, "HH:mm jYYYY/jMM/jDD") }}
      </template>
      <template #price="{ row }">
        <div class="flex items-center justify-center gap-2">
          <span class="icon relative">
            {{ new Intl.NumberFormat().format(row?.price) }} تومان
          </span>
          <base-img
            :src="row?.type == 0 ? 'icons/input.svg' : 'icons/output.svg'"
            width="12px"
          />
        </div>
      </template>
    </elements-table-item-2>
    <base-no-item v-else class="pb-10 md:pb-0" />
  </div>
</template>

<script setup>
  import { useTransactionApi } from "@/composables/models/transaction/api";
  // import moment from "jalali-moment";

  const { getUserTransaction, loadingTransaction, transactions } =
    useTransactionApi();

  const headers = ref([
    { title: "کد تراکنش", value: "serial" },
    { title: "تاریخ ثبت", value: "date", type: "date" },
    { title: "مبلغ", value: "price", type: "price" },
  ]);

  onMounted(() => {
    getUserTransaction();
  });
</script>

<style lang="scss">
  @media (max-width: 1500px) and (min-width: 960px) {
    .wallet-transaction .width-dashboard {
      // max-height: calc(100vh - 370px) !important;
    }
  }
</style>
