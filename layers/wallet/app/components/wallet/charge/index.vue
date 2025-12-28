<template>
  <base-row class="my-6 flex items-center">
    <base-col lg="4" sm="6" cols="12">
      <elements-box-item-50
        title="کل پولم"
        image=""
        :hasBtn="true"
        :amount="userStore.user?.total_money || 0"
        btnText="شارژ کیف پول"
        containerClass="h-[176px]  w-full"
        @clickBtn="showDialog = true"
      />
    </base-col>
    <base-col cols="12">
      <base-skeleton v-if="loadingCharge" width="100%" height="200px" />

      <div
        v-else-if="charges?.length"
        class="block w-full overflow-x-auto border border-gray-200 bg-white"
      >
        <table class="w-full min-w-max border-collapse text-center">
          <thead class="bg-gray-50 text-14 font-semibold text-gray-700">
            <tr>
              <th class="py-3">شماره پیگیری</th>
              <th class="py-3">مبلغ</th>
              <th class="py-3">روش پرداخت</th>
              <th class="py-3">وضعیت</th>
              <th class="py-3">تاریخ</th>
            </tr>
          </thead>

          <tbody class="p-2 text-14 text-gray-700">
            <tr
              v-for="(row, index) in charges"
              :key="index"
              class="border-b border-gray-200 hover:bg-gray-50"
            >
              <td class="py-3">{{ row.payment?.transaction_id }}</td>
              <td class="py-3">{{ formatNumber(row.amount) }}تومان</td>
              <td class="py-3">{{ row.payment?.gateway }}</td>
              <td class="py-3 text-center">
                <template
                  v-if="row.status === 'موفق' || row.status === 'ناموفق'"
                >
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
      <base-no-item v-else />
    </base-col>
  </base-row>
  <wallet-charge-dialog v-model="showDialog" />
</template>

<script setup>
  import { useChargeApi } from "@/composables/models/charge/api";

  const showDialog = ref(false);
  const { charges, getCharges, loadingCharge } = useChargeApi();

  const userStore = useUserStore();

  getCharges();
</script>

<style scoped lang="scss"></style>
