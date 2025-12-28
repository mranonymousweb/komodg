<template>
  <div>
    <h5
      class="gi-single-title font-Poppins mb-[20px] block text-[22px] font-medium capitalize leading-[35px] tracking-[0.02rem] text-[#4b5966] max-[1199px]:text-[20px] max-[1199px]:leading-[33px] max-[767px]:text-[18px] max-[767px]:leading-[31px]"
    >
      {{ title }}
    </h5>
    <div class="gi-single-rating-wrap mb-[14px] flex items-center">
      <div class="gi-single-rating leading-[17px]">
        <form-rating
          v-model="rating"
          class="float-left"
          size="sm"
          hideDetails
          disabled
        />
      </div>
      <div class="mx-2 text-[#999]"> | </div>
      <span class="gi-read-review leading-[17px] text-[#999]">
        <div class="text-[14px] leading-[20px] text-[#999] hover:text-primary">
          {{ ratingDetail }} امتیاز
        </div>
      </span>
    </div>
    <div
      class="gi-single-price-stoke mb-[15px] flex flex-col justify-between pb-[15px] pt-[15px] xs:flex-row"
    >
      <div class="gi-single-price order-2 flex flex-col xs:order-1">
        <div class="gi-single-price flex flex-col">
          <span
            class="font-Poppins block text-14 font-medium uppercase leading-[1.1] tracking-[0.04rem] text-gray-600"
          >
            کرایه روزانه
          </span>
          <div
            class="final-price font-Poppins mb-2 text-[20px] font-semibold leading-[32px] tracking-[0] text-[#4b5966] max-[1199px]:text-[20px]"
          >
            <span class="text-primary">{{ dailyRentPrice }}</span>
            <small class="text-12 font-normal"> تومان </small>
          </div>
        </div>

        <p>{{ desc }}</p>

        <ul>
          <li class="mb-2 flex items-center text-14 text-gray-600">
            پیش پرداخت:
            <span class="mr-1 font-semibold text-primary">
              <template v-if="depositPrice > 0">
                {{ depositPrice }} <span class="text-14">تومان</span>
              </template>
              <template v-else> ندارد </template>
            </span>
          </li>
          <li
            v-for="(item, index) in options"
            :key="index"
            class="mb-2 flex items-center text-14 text-gray-600"
          >
            {{ item.name }}:
            <span class="mr-1 font-semibold text-primary">
              {{ item.values?.[0] || "" }}
            </span>
          </li>
        </ul>
      </div>
      <div class="gi-single-stoke order-1 mb-6 flex flex-col xs:order-2">
        <span
          class="gi-single-sku mb-2 text-[18px] font-semibold leading-[32px] tracking-[0.02rem] text-[#4b5966] xs:mb-[15px]"
        >
          <span class="text-14 text-gray-600">کد محصول:</span> {{ code }}
        </span>
        <span
          class="gi-single-ps-title mb-6 text-[16px] leading-[1] tracking-[0]"
          :class="isAvailable ? 'text-primary' : 'text-error'"
        >
          {{ isAvailable ? "قابل رزرو" : "رزرو شده" }}
        </span>
        <product-btn
          v-if="userStore?.user?.id !== modelValue?.create_by?.id"
          :productSlug="modelValue?.slug"
          :isLiked="modelValue?.is_liked"
          :tel="modelValue?.create_by?.cellphone"
          :userId="modelValue?.create_by?.id"
          :productId="modelValue.id"
          :hasCall="modelValue?.chat_only"
          :userName="modelValue?.create_by?.first_name"
          :userConversation="modelValue.conversation"
        />
      </div>
    </div>

    <elements-text-box-item-13
      v-if="specifications.length"
      :items="specifications"
    />
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const rating = defineModel("rating", {
    type: Number,
    default: 0,
  });

  ///// props/emits /////
  defineProps({
    title: {
      type: String,
      default: "",
    },
    ratingDetail: {
      type: [String, Number],
      default: "",
    },
    dailyRentPrice: {
      type: [String, Number],
      default: "",
    },
    depositPrice: {
      type: [String, Number],
      default: "",
    },

    code: {
      type: [String, Number],
      default: "",
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    desc: {
      type: String,
      default: "",
    },
    /**
     *
     */
    specifications: {
      type: [Array, Object],
      default: () => [],
    },
    options: {
      type: [Array],
      default: () => [],
    },

    modelValue: {
      type: [Object, Array],
      default: () => ({}),
    },
  });

  const userStore = useUserStore();

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
