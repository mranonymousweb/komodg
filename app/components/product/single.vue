<template>
  <div class="mx-auto flex !max-w-[1600px] flex-wrap items-center justify-between">
    <div v-if="loading" class="flex w-full items-center justify-center gap-3">
      <base-skeleton height="200px" width="50%" class="flex-1 !rounded-12" />
      <div class="flex w-1/2 flex-col">
        <base-skeleton height="40px" width="40%" class="mb-5 !rounded-12" />
        <base-skeleton
          v-for="i in 3"
          :key="i"
          height="20px"
          width="80%"
          class="mb-2 !rounded-12"
        />
        <div class="flex gap-3">
          <base-skeleton
            v-for="i in 3"
            :key="i"
            height="40px"
            width="40px"
            class="!rounded-12"
          />
        </div>
      </div>
    </div>
    <div v-else class="flex w-full flex-wrap">
      <div class="gi-pro-rightside gi-common-rightside w-full">
        <div class="single-pro-block">
          <div class="single-pro-inner">
            <div class="flex w-full flex-wrap">
              <div
                class="single-pro-img single-pro-img-no-sidebar relative w-[40%] max-[991px]:m-auto max-[991px]:w-full max-[991px]:max-w-[500px] max-[991px]:pl-[12px] max-[420px]:px-[0]"
              >
                <div class="sticky top-[30px]">
                  <div
                    class="single-product-scroll rounded-[5px] border border-solid border-[#eee] p-2 md:p-[15px]"
                  >
                    <base-img-slider :gallery="gallery" :index="0" />
                  </div>

                  <div class="my-4 w-full rounded border border-[#eee] p-3">
                    <nuxt-link :to="`/profile/${modelValue?.create_by?.code}`">
                      <div class="flex items-center gap-2">
                        <img
                          :src="
                            modelValue?.create_by?.avatar || '/images/default-avatar.png'
                          "
                          alt="avatar"
                          class="h-10 w-10 rounded-full border"
                        />
                        <div class="flex flex-col">
                          <span class="text-sm font-semibold text-gray-700">
                            {{ modelValue?.create_by?.first_name || "" }}
                          </span>
                          <span class="text-xs text-gray-500">
                            مشاهده پروفایل و آگهی‌ها
                          </span>
                        </div>
                      </div>
                    </nuxt-link>
                  </div>
                  <div class="my-4 w-full rounded border border-[#eee] p-3">
                    <product-report :id="modelValue?.id" />
                  </div>
                  <div class="my-4 w-full rounded border border-[#eee] p-3">
                    <nuxt-link :to="`/profile/${modelValue?.create_by?.code}`">
                      <div class="flex items-center gap-2">
                        
                        <div class="flex gap-2 text-center items-center justify-center sdfa">
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:share-variant" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:content-copy" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:alpha-x-box" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:whatsapp" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:instagram" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:telegram" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                          <base-btn
                            variant="solid"
                            class="rounded-md bg-primary px-4 py-1 text-white"
                            :class="isButtonFullWidth && 'flex-1'"
                            :square="!isButtonFullWidth"
                            :loading="loadingConversation"
                            @click="handleChat"
                          >
                            <div
                              class="text-center"
                              :class="isButtonFullWidth && 'flex items-center gap-1'"
                            >
                              <nuxt-icon name="mdi:content-save" class="mx-auto text-24" />
                            </div>
                          </base-btn>
                        </div>
                      </div>
                    </nuxt-link>
                  </div>
                </div>
              </div>

              <div
                class="single-pro-desc single-pro-desc-no-sidebar relative w-[60%] max-[991px]:mt-[30px] max-[991px]:w-full max-[991px]:pl-[0] ltr:pl-[12px] rtl:pr-[12px]"
              >
                <div class="single-pro-content">
                  <elements-text-box-item-5
                    :title="modelValue?.name"
                    :subTitle="productWhenWhere"
                    titleClass="text-product-text text-18 md:text-24 font-semibold"
                    class="mb-3 border-b border-gray-200 pb-3"
                  />

                  <elements-text-box-item-18
                    v-for="item in showAllSpecs ? productInfo : productInfo.slice(0, 4)"
                    :key="item"
                    :title="item?.title"
                    :subTitle="item?.subTitle"
                  />

                  <div class="divider !my-8">
                    <div
                      class="flex cursor-pointer items-center rounded-6 border border-gray-200 px-4 py-2 text-12 font-bold"
                      @click="showAllSpecs = !showAllSpecs"
                    >
                      {{ showAllSpecs ? "مشاهده کمتر" : "مشاهده همه ویژگی ها" }}
                      <nuxt-icon name="mdi:chevron-left" class="mr-2" />
                    </div>
                  </div>

                  <client-only>
                    <div class="lg-px:14 md:px-12">
                      <product-btn
                        v-if="userStore?.user?.id !== modelValue?.create_by?.id"
                        :tel="modelValue?.create_by?.cellphone"
                        :productSlug="modelValue?.slug"
                        :userId="modelValue?.create_by?.id"
                        :productId="modelValue.id"
                        :isLiked="modelValue?.is_liked"
                        :hasCall="modelValue?.chat_only"
                        :userName="modelValue?.create_by?.first_name"
                        :isBuyable="
                          modelValue?.is_buyable &&
                          userStore?.user?.id !== modelValue?.create_by?.id &&
                          modelValue?.status != getStatusById(47) &&
                          modelValue?.status != getStatusById(48)
                        "
                        :isReserved="modelValue?.is_reserved_by_user"
                        :userConversation="modelValue.conversation"
                        isButtonFullWidth
                        class="px-1"
                      />
                      <product-reserve-btn
                        v-if="
                          modelValue?.is_reservable &&
                          userStore?.user?.id !== modelValue?.create_by?.id &&
                          modelValue?.status != getStatusById(47) &&
                          modelValue?.status != getStatusById(48)
                        "
                        :id="modelValue?.id"
                        :dailyRentPrice="modelValue?.variants?.[0]?.daily_rent_price"
                        :isReserved="modelValue?.is_reserved_by_user"
                        class="my-3 w-full"
                      />
                    </div>
                  </client-only>

                  <product-tabs
                    v-model="tabModel"
                    :tabs="tabs"
                    :loading="loadingProduct"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from "@/stores/user";

///// imports /////
// import { useUserStore } from "@/stores/user";

///// page meta /////

///// v-models /////

///// props/emits /////

const props = defineProps({
  /**
   *
   */
  modelValue: {
    type: [Array, Object],
    default: () => [],
  },
  /**
   *
   */
  loading: {
    type: Boolean,
    default: false,
  },
});

///// refs /////

const userStore = useUserStore();

const rating = ref(0);
const showAllSpecs = ref(false);

///// composables/stores /////
watchEffect(() => {
  rating.value = props.modelValue?.rate ?? 0;
});

///// computed /////
const gallery = computed(() => {
  if (!props.modelValue) return [];

  return [...(props.modelValue.gallery || [])];
});

// const specifications = computed(() => {
//   const specifications = props.modelValue?.specifications?.map((item) => {
//     return {
//       property: item?.attribute_name || "",
//       value: item?.value_title || "",
//     };
//   });

//   return specifications;
// });

const productWhenWhere = computed(() => {
  if (!props.modelValue) return "";

  return `${formatTimeAgo(props.modelValue?.created_at)} در ${
    props.modelValue?.county?.name
  } ${props.modelValue?.district ? `، ${props.modelValue?.district}` : ""}`;
});

const productInfo = computed(() => {
  if (!props.modelValue) return null;

  const attrs = props.modelValue?.default_variant?.attribute_variants?.map((item) => {
    return {
      title: item?.attribute?.name,
      subTitle: item?.attribute_value?.title,
    };
  });

  const prices = [
    {
      title: "کرایه روزانه",
      subTitle: `${formatNumber(
        +props.modelValue?.default_variant?.daily_rent_price
      )} تومان`,
    },
    {
      title: "ودیعه/ضمانت",
      subTitle: props.modelValue?.guarantee ? props.modelValue?.guarantee : "ندارد",
    },
    {
      title: "جریمه دیرکرد",
      subTitle: props.modelValue?.penalty_price
        ? props.modelValue?.penalty_price
        : "ندارد",
    },
    {
      title: "قیمت فروش",
      subTitle: `${formatNumber(+props.modelValue?.default_variant?.price)} تومان`,
    },
    {
      title: "قیمت فروش",
      subTitle: props.modelValue.extra_desc || "-",
    },
    {
      title: "لینک سایت یا شبکه اجتماعی (پرداخت جدا)",
      subTitle: props.modelValue.website_link || "-",
    },
  ];

  return [...prices, ...attrs];
});

const tabs = ref([
  {
    title: "جزئیات",
    key: "detail",
    component: "elements-text-box-item-12",
    bind: {
      desc: computed(() => props.modelValue?.desc),
    },
  },

  // NOTE: Maybe the reviews will be needed again, so it's better to comment than delete. (Kiumarsi)
  // {
  //   title: "نظرات",
  //   key: "reviews",
  //   component: "elements-box-item-41",
  //   bind: {
  //     productId: computed(() => product.value.id),
  //     reviews: computed(() => product.value?.reviews),
  //     loadingReview: loadingProduct.value,
  //   },
  // },
]);

const tabModel = ref(tabs.value?.[0]?.key);

///// lifecycle /////
</script>
<style scoped>

.sdfa{
  text-align: center;
  align-items: center;
  justify-content: center;
}

</style>