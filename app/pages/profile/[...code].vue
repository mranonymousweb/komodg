<template>
  <div class="mx-auto max-w-[600px] p-4">
    <!-- بالای پروفایل -->
    <div class="flex flex-col justify-center gap-4">
      <base-row
        no-gutters
        class="items-center justify-center sm:justify-between"
      >
        <base-col sm="2" cols="3">
          <base-img
            :src="profile?.user?.avatar || '/svg/profile.svg'"
            :width="$display.mdAndUp ? '80px' : '60px'"
            :height="$display.mdAndUp ? '80px' : '60px'"
            class="mx-auto box-content rounded-full border-[3px] border-primary"
            cover
            fillContent
          />
        </base-col>
        <base-col
          sm="9"
          cols="12"
          class="mt-4 flex justify-between text-center"
        >
          <div>
            <p class="font-bold">{{ profile?.user?.products_count || 0 }}</p>
            <p class="text-12 text-gray-500">پست</p>
          </div>
          <div>
            <p class="font-bold">{{ profile?.user?.followers || 0 }}</p>
            <p class="text-12 text-gray-500">فالوکنا</p>
          </div>
          <div>
            <p class="font-bold">{{ profile?.user?.followings || 0 }}</p>
            <p class="text-12 text-gray-500">فالویینگ</p>
          </div>
        </base-col>
      </base-row>

      <client-only>
        <div class="flex">
          <follow-btn
            :followedId="profile?.user?.id"
            @changeFollowers="profile.user.followers += $event ? 1 : -1"
          />
        </div>
      </client-only>

      <div class="flex-1">
        <h2 class="text-lg font-bold">{{ profile?.user?.first_name }} </h2>
        <p class="text-gray-500m mt-2 text-sm">
          {{ profile?.user?.desc }}
        </p>

        <div v-if="profile?.user?.county" class="mt-2 flex">
          <nuxt-icon name="mdi:map-marker-outline" size="18" />
          <b class="mr-1 text-sm">
            {{ profile?.user?.county }}
          </b>
        </div>

        <div v-if="profile?.user?.last_online_at" class="mt-2 flex">
          <nuxt-icon name="mdi:clock-outline" size="18" />
          <template v-if="lastOnlineDay || lastOnlineHour || lastOnlineMinutes">
            <b v-if="lastOnlineDay" class="mr-1 text-sm">
              {{ lastOnlineDay }} روز قبل
            </b>
            <b v-if="lastOnlineHour" class="mr-1 text-sm">
              {{ lastOnlineHour }} ساعت قبل
            </b>
            <b v-if="lastOnlineMinutes" class="mr-1 text-sm">
              {{ lastOnlineMinutes }} دقیقه قبل
            </b>
          </template>
          <b v-else class="mr-1 text-sm"> به تازگی </b>
        </div>

        <div class="mt-2 flex items-center">
          <form-rating
            :modelValue="profile?.user?.rate"
            size="sm"
            hideDetails
            disabled
          />

          <small class="mr-1">({{ profile?.user?.rate_count }})</small>
        </div>
      </div>
    </div>

    <base-tab
      v-model="activeTab"
      :tabs="items"
      height="728px"
      tabsContainerClass="pb-2 mt-8  bg-white "
      activeClass="font-bold"
      tabsClass="text-dark-gray md:px-0"
    >
      <template #content="{ tab }">
        <div v-if="tab.key === 'products'" class="mt-3 gap-1">
          <base-row v-if="profile?.products?.length">
            <base-col
              v-for="(item, index) in profile?.products"
              :key="index"
              cols="12"
              sm="6"
            >
              <product-item
                :modelValue="item"
                :rate="item?.rate"
                :isLiked="item?.is_liked"
                :isSale="item?.on_sale"
                :category="item?.categories?.[0]?.title"
                :title="item?.name"
                :img="item?.gallery[0]"
                :offerPrice="item?.offer_price"
                :totalPrice="item?.offerPrice"
                :slug="item?.slug"
                :code="item?.code"
                :desc="item?.product?.excerpt"
                :createdAt="item.created_at"
                :location="item.county?.name"
                :saleDeadline="item?.default_variant?.date_to"
                :saleStart="item?.default_variant?.date_from"
                :price="item?.variants?.[0]?.daily_rent_price || item?.price"
                :variant="item?.default_variant"
                :colors="item?.colors?.[0]?.hex"
                :idx="index"
              />
            </base-col>
          </base-row>
          <div v-else class="flex h-full w-full items-center justify-center">
            <base-no-item class="py-10 md:pb-0" />
          </div>
        </div>

        <div v-else-if="tab.key === 'orders'" class="mt-4 space-y-3">
          <div
            v-for="(detail, i) in details"
            :key="i"
            class="flex justify-between border-b pb-2"
          >
            <small class="text-gray-600">{{ detail.title }}</small>
            <div class="font-bold">{{ detail.value || 0 }} </div>
          </div>
        </div>

        <div v-else-if="tab.key === 'reviews'" class="mt-4 space-y-3">
          <template v-if="profile?.reviews?.length">
            <elements-box-item-41
              :reviews="profile?.reviews"
              :loadingReview="loadingUser"
              class="pa-4 mb-6"
              :hasTitle="true"
            />
          </template>
          <div v-else class="flex h-full w-full items-center justify-center">
            <base-no-item class="py-10 md:pb-0" />
          </div>
        </div>
      </template>
    </base-tab>
  </div>
</template>

<script setup>
  import { useUserApi } from "@/composables/models/user/api";

  const { getProfile, profile, loadingUser } = useUserApi();

  const activeTab = ref("products");
  const route = useRoute();

  const items = ref([
    { key: "products", title: "پستام" },
    { key: "orders", title: "معامله هام" },
    { key: "reviews", title: "نظراتون" },
  ]);

  const lastOnlineDay = computed(() =>
    getDifferenceTimeFromNow(profile.value?.user?.last_online_at),
  );

  const lastOnlineHour = computed(
    () =>
      getDifferenceTimeFromNow(profile.value?.user?.last_online_at, "hours") %
      24,
  );

  const lastOnlineMinutes = computed(
    () =>
      getDifferenceTimeFromNow(profile.value?.user?.last_online_at, "minutes") %
      60,
  );

  const details = computed(() => [
    {
      title: "معاملات موفق",
      value: profile.value?.user?.success_orders_count,
    },
    // {
    //   title: "فروش‌ها",
    //   value: profile.value?.user?.felan,
    // },
    {
      title: "اجاره‌ها",
      value: profile.value?.user?.all_orders_count,
    },
    {
      title: "نظرات کاربران",
      value: profile.value?.user?.rate_count,
    },
    {
      title: "امتیاز میانگین",
      value: profile.value?.user?.rate,
    },
    {
      title: "درصد رضایت معاملات",
      value: Math.ceil(profile.value?.user?.rate * 20) + "%",
    },
  ]);

  await getProfile(route.params.code);
</script>
