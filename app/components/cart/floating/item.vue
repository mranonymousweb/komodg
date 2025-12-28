<template>
  <div v-if="cart?.length > 0" class="relative px-5 py-2">
    <div class="col-span-2 mb-6 flex w-full items-center justify-between gap-6">
      <base-btn
        variant="text"
        class="ml-auto p-0 text-12"
        @click="vModel = false"
      >
        <nuxt-icon size="20" name="mdi:close" class="text-dark-gray" />
      </base-btn>
      <div class="flex w-full justify-center">
        <p class="text-20 font-bold text-dark-gray">{{ title }}</p>
      </div>

      <base-btn
        variant="outlined"
        :loading="loading"
        color="primary"
        size="sm"
        class="!h-[40px] w-[120px] text-12 text-dark-gray"
        @click="removeBasket"
      >
        {{ cardTitleButton }}
      </base-btn>
    </div>

    <base-row no-gutters>
      <base-col v-for="(item, index) in products" :key="index" cols="12">
        <div class="mb-6 rounded-16 border border-light-gray p-3">
          <elements-box-item-33
            :counter="item.count"
            :title="item?.variant?.full_title"
            titleClass="text-16 font-normal line-clamp-2 h-[50px]"
            :price="item?.variant?.price"
            :offerPrice="item?.variant?.sale_price"
            :onSale="item?.variant?.on_sale"
            :name="item?.product?.name"
            :englishName="item?.product?.english_name"
            :variant="item?.variant"
            :values="item?.variant?.values"
            :countLoading="loading"
            :guarantee="item?.variant?.guarantee"
            :vertical="$display.smAndDown"
            :src="item?.product?.image"
            :isTransparent="true"
            :url="`/products/${item?.product?.code}/${item?.product?.slug}`"
          />
        </div>
      </base-col>
    </base-row>

    <div class="cart-list-content block h-[110px] w-full">
      <div class="flex items-center justify-between pt-3">
        <p class="text-16 font-bold text-dark-gray">مجموع</p>
        <p class="text-16 font-bold text-dark-gray">
          {{ new Intl.NumberFormat().format(totalPrice) || "-" }}
          <small class="font-bold text-dark-gray">تومان</small>
        </p>
      </div>
      <base-btn block color="primary" large class="my-2 rounded-12" :to="to">
        <p class="text-16 font-bold text-white">{{ stickyButton }}</p>
      </base-btn>
    </div>
  </div>

  <div
    v-else
    class="flex flex-col items-center justify-center rounded-12 p-4"
    min-height="200px"
    min-width="200px"
  >
    <nuxt-icon size="30" name="mdi:cart" class="text-gray" />
    <p class="text-gray mt-1 text-14">سبد خرید شما خالی است!</p>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  const emit = defineEmits(["remove"]);

  const props = defineProps({
    title: {
      type: String,
      default: "سبد خرید",
    },
    cardTitleButton: {
      type: String,
      default: "حذف تمام کالاها",
    },
    stickyButton: {
      type: String,
      default: "تکمیل فرایند خرید",
    },
    to: {
      type: String,
      default: "/cart",
    },
    totalPrice: {
      type: [String, Number],
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    products: {
      type: Array,
      default: () => [],
    },
  });

  const cart = computed(() => props.products);

  const removeBasket = () => {
    emit("remove");
  };
</script>

<style scoped lang="scss">
  .cart-list-content {
    position: sticky;
    bottom: 0;

    z-index: 5;
    background-color: white;
  }
</style>
