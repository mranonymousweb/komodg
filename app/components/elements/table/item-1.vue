import { default } from '../../base/dynamic/card.vue';
<template>
  <base-card
    class="overflow-hidden !rounded-12 border border-gray-200 !px-0 !py-0"
  >
    <base-card-text class="!rounded-2xl bg-white !px-0 !py-0 shadow-md">
      <table
        v-if="$display.mdAndUp"
        class="!w-full border-collapse overflow-hidden rounded-8 text-center shadow-sm"
      >
        <thead class="font-semibold text-gray-800">
          <tr class="">
            <th class="py-3">ردیف</th>
            <th class="py-3">محصول</th>
            <th class="py-3">قیمت</th>
            <th class="py-3">تعداد</th>
            <th class="py-3">مجموع قیمت</th>
          </tr>
        </thead>
        <tbody class="text-center text-gray-700">
          <tr
            v-for="(item, index) in items"
            :key="item?.id || index"
            class="border-b border-gray-200 transition hover:bg-gray-50"
          >
            <td class="px-4 py-4">{{ index + 1 }}</td>
            <td class="px-4 py-4">
              <div class="flex flex-col items-center justify-center gap-3">
                <base-img
                  contain
                  max-height="50px"
                  max-width="50px"
                  :src="item?.variant?.product?.image || '/img/default.jpg'"
                  class="rounded-md"
                  alt="product image"
                />
                <p class="max-w-[350px] truncate">{{
                  item?.variant?.full_title || "-"
                }}</p>
              </div>
            </td>
            <td class="px-4 py-4">{{ formatNumber(item.price) }} تومان</td>
            <td class="px-4 py-4">{{ item.count }} عدد</td>
            <td class="px-4 py-4">{{ formatNumber(item.total) }} تومان</td>
          </tr>

          <!-- هزینه ارسال -->
          <tr class="font-medium">
            <td colspan="4" class="px-4 py-4 text-right">هزینه ارسال</td>
            <td class="px-4 py-4">{{ formatNumber(deliveryPrice) }} تومان</td>
          </tr>

          <!-- مجموع -->
          <tr class="bg-gray-100 font-bold text-gray-900">
            <td colspan="4" class="px-4 py-4 text-right">مجموع</td>
            <td class="px-4 py-4">{{ formatNumber(payablePrice) }} تومان</td>
          </tr>
        </tbody>
      </table>

      <!-- نسخه موبایل -->
      <div v-else class="h-full w-full space-y-4 overflow-x-auto">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="rounded-xl bg-white p-4 shadow"
        >
          <elements-box-item-11
            :vertical="$display.xsOnly ? true : false"
            :hasCounter="false"
            :title="item?.variant?.full_title"
            :price="item?.total"
            :src="item?.variant?.product?.image || '/img/default.jpg'"
            :count="item?.count"
          />
        </div>
      </div>
    </base-card-text>
  </base-card>
</template>

<script setup>
  defineProps({
    items: {
      type: Array,
      required: true,
    },

    deliveryPrice: {
      type: [Number, String],
      required: true,
    },

    payablePrice: {
      type: [Number, String],
      required: true,
    },
  });
</script>

<style lang="scss" scoped>
  .bg-custom-gray {
    background-color: #f5f5f5;
  }
</style>
