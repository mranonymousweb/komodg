<template>
  <div>
    <base-row class="my-6 flex items-center">
      <base-col lg="4" sm="6" cols="12">
        <elements-box-item-50
          title="شماره شبا"
          image=""
          containerClass="h-[176px]  w-full"
          :hasBtn="true"
          :amount="userStore.user.sheba"
          postfix=""
          btnText="ثبت شبا"
          @clickBtn="showshebaDialog = true"
        />
      </base-col>
      <base-col lg="4" sm="6" cols="12">
        <elements-box-item-50
          title="موجودی قابل پرداخت پس از کسر کارمزد پلتفرم"
          :hasBtn="true"
          :amount="userStore.user?.balance || 0"
          containerClass="h-[176px]  w-full"
          @clickBtn="showDialog = true"
        />
      </base-col>
      <base-col cols="12">
        <base-skeleton v-if="loadingWithdraw" width="100%" height="200px" />

        <div
          v-else-if="withdraws?.length"
          class="block w-full overflow-x-auto border border-gray-200 bg-white"
        >
          <table class="w-full min-w-max border-collapse text-center">
            <thead class="bg-gray-50 text-14 font-semibold text-gray-700">
              <tr>
                <th class="py-3">شماره پیگیری</th>
                <th class="py-3">شبا</th>
                <th class="py-3">مبلغ</th>
                <th class="py-3">وضعیت</th>
                <th class="py-3">تاریخ</th>
              </tr>
            </thead>

            <tbody class="p-2 text-center text-14 text-gray-700">
              <tr
                v-for="(row, index) in withdraws"
                :key="index"
                class="border-b border-gray-200 hover:bg-gray-50"
              >
                <td class="py-3">{{ row.trackingNumber }}</td>
                <td class="py-3">{{ row.sheba }}</td>
                <td class="py-3">{{ formatNumber(row.amount) }} تومان</td>

                <td class="flex justify-center py-3 text-center">
                  <template
                    v-if="row?.status === 'موفق' || row?.status === 'ناموفق'"
                  >
                    <nuxt-icon
                      size="24"
                      :name="row.status === 'موفق' ? 'mdi:check' : 'mdi:close'"
                      :class="
                        row.status === 'موفق'
                          ? 'text-green-500'
                          : 'text-red-600'
                      "
                    />
                  </template>
                  <template v-else>
                    <span class="text-14 text-primary">{{ row.status }}</span>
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

    <wallet-withdrawal-dialog v-model="showDialog" @getList="getWithdraws()" />
    <wallet-withdrawal-sheba-dialog v-model="showshebaDialog" />
  </div>
</template>

<script setup>
  import { useWithdrawApi } from "@/composables/models/withdraw/api";

  const showDialog = ref(false);
  const showshebaDialog = ref(false);
  const { getWithdraws, withdraws, loadingWithdraw } = useWithdrawApi();

  const userStore = useUserStore();

  getWithdraws();
</script>

<style scoped lang="scss"></style>
