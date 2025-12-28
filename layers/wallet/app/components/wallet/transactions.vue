<template>
  <div class="my-6">
    <base-skeleton v-if="loadingPayment" width="100%" height="200px" />
    <div
      v-else-if="payments?.length"
      class="block w-full overflow-x-auto border border-gray-200 bg-white"
    >
      <table class="w-full min-w-max border-collapse text-center">
        <thead class="bg-gray-50 text-14 font-semibold text-gray-700">
          <tr>
            <th class="py-3">کد سفارش</th>
            <th class="py-3">محصول</th>
            <th class="py-3">مشتری</th>
            <th class="py-3">مبلغ</th>
            <th class="py-3">کارمزد</th>
            <th class="py-3">مبلغ نهایی</th>
            <th class="py-3">وضعیت</th>
            <th class="py-3">تاریخ</th>
          </tr>
        </thead>

        <tbody class="p-2 text-14 text-gray-700">
          <tr
            v-for="(row, index) in payments"
            :key="index"
            class="border-b border-gray-200 hover:bg-gray-50"
          >
            <td class="py-3">{{ row.transaction_id }}</td>
            <td class="py-3">{{ row.product }}</td>
            <td class="py-3">{{ row.customer }}</td>
            <td class="py-3">{{ formatNumber(row.price) }} تومان</td>
            <td class="py-3">{{ formatNumber(row.fee) }}تومان</td>
            <td class="py-3">{{ formatNumber(row.finalAmount) }}تومان</td>
            <td class="py-3 text-center">
              <template v-if="row.status === 'موفق' || row.status === 'ناموفق'">
                <nuxt-icon
                  :name="row.status === 'موفق' ? 'mdi:check' : 'mdi:close'"
                  :class="
                    row.status === 'موفق' ? 'text-green-500' : 'text-red-600'
                  "
                />
              </template>

              <template v-else>
                <span class="text-primary">{{ row.status }}</span>
              </template>
            </td>
            <td class="py-3">
              {{ formatDatetime(row.created_at, " jDD jMMMM jYYYY ") }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else> <base-no-item /> </div>
  </div>
</template>

<script setup>
  import { usePaymentApi } from "@/composables/models/payment/api";

  const { payments, getReservation, loadingPayment } = usePaymentApi();

  getReservation();
</script>
