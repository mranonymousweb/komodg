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
          <base-col cols="3" lg="2" class="h-full">
            <base-img
              :width="width"
              contain
              :height="height"
              :src="src"
              class="mx-auto"
            />
          </base-col>
          <base-col cols="9" lg="10" class="h-full pr-4">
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
            <div
              v-if="variant && onSale && $display.mdAndUp"
              class="ml-9 ml-auto flex h-[34px] w-[210px] items-center justify-start gap-2 rounded-12 bg-tomato p-[10px]"
            >
              <nuxt-icon
                name="mdi:lightning-bolt"
                class="text-white"
                size="14"
              />
              <span color="tomato" class="text-12 text-white">
                سود شما از این خرید : {{ discountPercentage }} %
              </span>
            </div>
          </base-col>
          <base-col cols="12" class="mt-4">
            <base-row no-gutters class="h-full">
              <base-col cols="4" sm="3" lg="2">
                <div v-if="hasCounter" class="w-full">
                  <product-count-controller
                    v-model="count"
                    :loading="countLoading"
                    :variant="variant"
                    class="mx-auto w-full"
                    :customClass="true"
                    sizeIcon="20"
                  />
                </div>
              </base-col>

              <base-col cols="8" sm="9" lg="10" class="h-full pr-4">
                <div class="flex h-full items-center justify-between">
                  <div
                    v-if="variant && onSale && $display.mdAndDown"
                    class="mb-4 mr-auto"
                  >
                    <base-chip
                      color="tomato"
                      class="h-[28px] w-[39px] rounded-32 border-none bg-tomato text-12 text-white outline-none"
                    >
                      {{ discountPercentage }}%
                    </base-chip>
                  </div>
                  <div
                    class="flex flex-col text-center lg:items-center lg:justify-center"
                  >
                    <div
                      v-if="offerPrice"
                      class="my-1 mb-4 flex text-dark-gray"
                    >
                      <p
                        class="font-normal text-dark-gray"
                        :class="[offerPrice ? 'line-through' : '', priceClass]"
                      >
                        {{ formatNumber(price) || "-" }}
                      </p>
                      <p
                        class="mr-3 text-16 font-normal text-dark-gray"
                        :class="[offerPrice ? 'line-through' : '']"
                      >
                        تومان
                      </p>
                    </div>
                    <p class="text-dark-gray">
                      <span class="font-bold" :class="offerPriceClass">
                        {{ formatNumber(offerPrice ? offerPrice : price) }}
                      </span>
                      <span class="mr-3 text-16 font-normal">تومان</span>
                    </p>
                  </div>
                </div>
              </base-col>
            </base-row>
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
        "md:text-20 text-12 font-bold text-dark-gray pt-0 leading-[31px]",
    },

    priceClass: {
      type: String,
      default: "md:text-24 text-16  font-normal text-dark-gray",
    },
    offerPriceClass: {
      type: String,
      default: "font-bold md:text-24 text-16 ",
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
