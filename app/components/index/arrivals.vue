<template>
  <div>
    <section
      class="gi-product-tab gi-products wow fadeInUp pb-[16px] pt-[40px] max-[767px]:py-[30px]"
      data-wow-duration="2s"
    >
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div
          class="gi-tab-title inline-flex w-full justify-between px-[12px] max-[991px]:flex-col"
        >
          <div class="gi-main-title">
            <div class="section-title flex-start mb-[20px] flex">
              <div class="section-detail">
                <h2
                  class="gi-title font-manrope relative mb-[0] inline p-[0] text-[25px] font-semibold capitalize leading-[1] tracking-[0.01rem] text-[#4b5966] max-[991px]:text-[24px] max-[767px]:text-[22px] max-[575px]:text-[20px]"
                >
                  <span class="text-primary">جدیدترین ها</span>
                  <p
                    class="mt-[10px] max-w-[400px] text-[14px] font-light leading-[18px] text-[#777]"
                  >
                    لباس دلخواهت رو همین حالا آنلاین رزرو کن و تحویل بگیر
                  </p>
                </h2>
              </div>
            </div>
          </div>
          <div class="flex items-center">
            <base-btn
              v-for="value in types"
              :key="value.title"
              variant="text"
              size="sm"
              :color="selectedType == value.title ? 'grabit-green' : 'gray-300'"
              @click="selectedType = value.title"
            >
              {{ value.title }}
            </base-btn>
          </div>
        </div>
        <base-row class="w-full">
          <base-col
            v-for="(item, index) in filteredProducts"
            :key="index"
            class="!w-1/5 max-xl:!w-1/4 max-lg:!w-1/3 max-md:!w-1/2 max-sm:!w-full"
          >
            <product-item
              :modelValue="item"
              :rate="item?.rate"
              :isLiked="item?.is_liked"
              :isSale="item?.on_sale"
              :category="item?.categories?.[0]?.title"
              :title="item?.name"
              :img="item?.gallery?.[0]"
              :imgHover="item?.gallery?.[1] || item?.gallery?.[0] || ''"
              :offerPrice="item?.offer_price"
              :saleDeadline="item?.default_variant?.date_to"
              :saleStart="item?.default_variant?.date_from"
              :slug="item?.slug"
              :createdAt="item.created_at"
              :location="item.county?.name"
              :code="item?.code"
              :price="item?.variants?.[0]?.daily_rent_price || item?.price"
            />
          </base-col>
        </base-row>

        <div class="divider w-full pt-4">
          <div
            class="flex cursor-pointer items-center rounded-6 border border-gray-200 px-4 py-2 text-12 font-bold"
          >
            <nuxt-link to="/products"> موارد بیشتر </nuxt-link>
            <nuxt-icon name="mdi:chevron-left" class="mr-2" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const props = defineProps({
  products: {
    type: Array,
    default: () => [],
  },
});

const types = [
  {
    title: "همه",
    condition: () => true,
  },
  {
    title: "اجاره",
    condition: (item) => !!item.is_reservable,
  },
  {
    title: "فروش",
    condition: (item) => !!item.is_reservable,
  },
];

const selectedType = ref("همه");

const filteredProducts = computed(() => {
  const type = types.find((t) => t.title === selectedType.value);
  if (!type) return props.products;

  return props.products.filter(type.condition);
});
</script>
