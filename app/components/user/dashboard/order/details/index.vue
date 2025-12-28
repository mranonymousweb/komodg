<template>
  <div
    class="background-linear buy-history-list rounded-bottom relative z-1 flex flex-col overflow-hidden border-white px-10 py-14"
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
    <div v-else-if="items?.length">
      <elements-table-item-2
        :headers="headers"
        :items="items"
        class="scroll ltr overflow-y-auto"
      >
        <template #product="{ row }">
          <div class="flex items-center justify-center gap-2">
            <span>
              <base-img
                :src="row?.product?.image || 'img/default.jpg'"
                width="80px "
                aspect-ratio="1/1"
              />
            </span>
            <span class="icon relative">
              {{ row?.variant?.full_title }}
            </span>
          </div>
        </template>
        <template #price="{ row }">
          <span class="font-extrabold">
            {{ new Intl.NumberFormat().format(row?.price) }}
          </span>
          تومان
        </template>
        <template #count="{ row }">
          <span class="font-extrabold">
            {{ new Intl.NumberFormat().format(row.count) }}
          </span>
          عدد
        </template>
        <template #totalPrice="{ row }">
          <span class="font-extrabold">
            {{ new Intl.NumberFormat().format(row.total_price) }}
          </span>
          تومان
        </template>
        <template #more="{ row }">
          <user-dashboard-order-dialog :item="row" />
        </template>
      </elements-table-item-2>
      <div class="mt-10 w-full border-white" />
      <div
        class="mt-5 flex justify-between text-16 font-extrabold text-dark-gray"
      >
        <span> مجموع</span>
        <span>{{ totalPrice }} تومان </span>
      </div>
    </div>
    <base-no-item v-else />
  </div>
</template>

<script setup>
  const props = defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const headers = [
    { title: "محصول", value: "product" },
    { title: "قیمت", value: "price", type: "price" },
    { title: "تعداد", value: "count", postfix: "عدد" },
    { title: "مجموع قیمت", value: "totalPrice" },
    { title: "", value: "more" },
  ];

  const totalPrice = computed(() => {
    let sum = 0;
    props.items.forEach((item) => (sum += Number(item?.total_price)));

    return new Intl.NumberFormat().format(sum);
  });
</script>
