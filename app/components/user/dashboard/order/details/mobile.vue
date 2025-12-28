<template>
  <div class="bg-[#E6EBF433] px-4">
    <div v-if="loading && !items.length">
      <base-skeleton
        v-for="i in 5"
        :key="i"
        width="100%"
        height="130px"
        class="mb-3 !rounded-12"
      />
    </div>
    <div v-else-if="items.length">
      <base-row noGutters>
        <base-col
          v-for="item in items"
          :key="item.id"
          col="12"
          sm="6"
          class="w-full p-0 sm:p-2"
        >
          <elements-image-box-item-22
            :title="item?.variant?.full_title"
            :count="item?.count"
            :price="item?.total_price"
            :img="item?.product?.image"
            :details="item?.variant?.values"
            contentClass="first:rounded-t-12 !border-b-0 !border-t-4 !border-l-4 !border-r-4 sm:!rounded-12 sm:!border-b-4"
          />
        </base-col>
      </base-row>
      <elements-text-box-item-5
        isNoGutters
        title="مجموع"
        :subTitle="totalPrice"
        horizontal
        titleClass="text-start font-bold text-14"
        contentClass="px-6 sm:mx-2 mb-6 border-[#ffffff] !border-4 rounded-b-12 py-4 sm:rounded-12"
      >
        <template #subTitle>
          <div class="text-end text-14 font-normal text-dark-gray">
            <span class="font-bold"> {{ totalPrice }}</span>
            تومان
          </div>
        </template>
      </elements-text-box-item-5>
    </div>
    <base-no-item v-else class="pb-10 md:pb-0" />
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// props/emits /////
  const props = defineProps({
    items: {
      type: Array,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const totalPrice = computed(() => {
    return props.items.reduce(
      (acc, item) => acc + +item.price * +item.count,
      0,
    );
  });

  ///// watchers /////

  ///// functions /////

  ///// lifecycle /////
</script>
