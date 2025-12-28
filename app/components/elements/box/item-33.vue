<template>
  <div>
    <base-card
      :to="url"
      class="!p-0"
      :class="isTransparent ? 'bg-transparent' : ''"
    >
      <base-card-text class="!p-0">
        <base-row no-gutters>
          <!-- :class="vertical ? 'justify-center' : 'justify-start'" -->
          <base-col cols="3" lg="4" class="h-full">
            <base-img
              :width="width"
              contain
              :height="height"
              :src="src"
              class="mx-auto"
            />
          </base-col>
          <base-col cols="9" lg="8" class="h-full px-0 pr-4">
            <elements-titles-item-3 :title="name" :titleClass="titleClass" />
            <p class="mt-2 text-16 font-normal text-dark-gray">
              {{ englishName }}
            </p>
            <div
              v-if="guarantee"
              class="mt-5 flex items-center justify-start rounded-lg px-1"
            >
              <base-img
                src="svg/guarantee.svg"
                max-height="40px"
                max-width="50px"
                width="20px"
                height="20px"
              />
              <div
                class="mr-3 text-12 text-dark-gray md:text-16"
                v-html="guaranty"
              />
            </div>

            <template v-if="values">
              <span
                v-for="(color, index) in values"
                :key="index"
                class="mt-5 flex items-center justify-start rounded-lg px-1"
              >
                <div v-if="color.attribute?.name == 'رنگ'" class="flex">
                  <div
                    class="ml-3 flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded-full"
                    :style="`background: ${color.hex}`"
                  />
                  <p class="text-12 text-dark-gray md:text-16">
                    رنگ {{ color.title }}
                  </p>
                </div>
              </span>
            </template>
          </base-col>
          <base-col
            cols="12"
            class="mt-4 flex items-center justify-between px-1"
          >
            <div v-if="hasCounter" class="mt-auto w-[131px]">
              <product-count-controller
                v-model="count"
                :loading="countLoading"
                :variant="variant"
                class="m-0 mx-auto h-[40px]"
                sizeIcon="16"
                :customClass="true"
              />
            </div>
            <div class="my-auto ml-9">
              <base-chip
                v-if="variant && onSale"
                color="tomato"
                class="h-[28px] w-[39px] rounded-32 bg-tomato text-12 text-white"
              >
                {{ discountPercentage }}%
              </base-chip>
            </div>
            <div
              class="flex h-full items-center justify-between"
              :class="[hasCounter ? '' : 'mt-0 sm:mt-5']"
            >
              <div
                class="flex flex-col text-center lg:items-center lg:justify-center"
              >
                <div v-if="offerPrice" class="my-1 flex text-black">
                  <p :class="[offerPrice ? 'line-through' : '', priceClass]">
                    {{ formatNumber(price) || "-" }}
                  </p>
                  <p
                    class="mr-3 text-14 font-normal text-dark-gray"
                    :class="[offerPrice ? 'line-through' : '']"
                  >
                    تومان
                  </p>
                </div>
                <p class="text-black">
                  <span :class="offerPriceClass">
                    {{ formatNumber(offerPrice ? offerPrice : price) }}
                  </span>
                  <span class="mr-3 text-14 font-normal">تومان</span>
                </p>
              </div>
            </div>
          </base-col>
        </base-row>
      </base-card-text>
    </base-card>
  </div>
</template>

<script setup>
  const props = defineProps({
    name: {
      type: String,
      required: true,
    },
    titleClass: {
      type: String,
      default:
        "md:text-16 text-14 font-normal text-dark-gray pt-0 leading-[24px] ",
    },

    priceClass: {
      type: String,
      default: "text-16 font-normal text-dark-gray",
    },
    offerPriceClass: {
      type: String,
      default: "font-bold text-16 text-dark-gray",
    },
    englishName: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    offerPrice: {
      type: String,
      default: "",
    },

    src: {
      type: String,
      default: () => "/img/default.jpg",
    },

    isTransparent: {
      type: Boolean,
      default: false,
    },
    width: {
      type: String,
      default: "100%",
    },
    height: {
      type: String,
      default: "100%",
    },
    values: {
      type: Array,
      default: () => [],
    },
    guaranty: {
      type: String,
      default: "",
    },
    variant: {
      type: Object,
      default: () => ({}),
    },
    hasCounter: {
      type: Boolean,
      default: true,
    },
    countLoading: {
      type: Boolean,
      default: false,
    },
    counter: {
      type: [Number, String],
      default: 0,
    },
    onSale: {
      type: Boolean,
      default: false,
    },
    url: {
      type: Boolean,
      default: false,
    },
  });

  const count = ref(props.counter);

  const discountPercentage = computed(() => {
    if (props.offerPrice && props.price) {
      const originalPrice = +props.price;
      const discountedPrice = +props.offerPrice;

      if (originalPrice > 0) {
        const discount = Math.round(
          ((originalPrice - discountedPrice) / originalPrice) * 100,
        );

        return discount > 0 ? discount : null;
      }
    }

    return null;
  });

  watch(
    () => props.counter,
    (newCount) => {
      count.value = newCount;
    },
  );
</script>
