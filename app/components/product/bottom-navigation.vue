<template>
  <base-card class="w-full !rounded-12">
    <base-card-text class="!rounded-12 text-dark-gray">
      <!-- No items in cart -->
      <base-row
        v-if="vModel == undefined || vModel == 0"
        no-gutters
        class="flex items-center justify-center"
      >
        <base-col xs="6" cols="12">
          <div
            v-if="onSale"
            class="position-relative flex justify-center pb-2 text-center"
          >
            <p class="position-relative text-16 font-bold text-dark-gray">
              <span class="line-through">
                {{ formatNumber(+price) }}
              </span>
              <span class="pr-1 font-normal"> تومان </span>
            </p>
          </div>
          <div class="flex justify-center text-20 font-bold text-dark-gray">
            <template v-if="variant">
              {{
                offerPrice ? formatNumber(+offerPrice) : formatNumber(+price)
              }}
              <span class="pr-1 text-16 font-normal"> تومان </span>
            </template>
            <template v-else>
              <span class="text-16">ناموجود</span>
            </template>
          </div>
        </base-col>
        <base-col xs="6" cols="12">
          <div class="p-0">
            <base-btn
              :disabled="countLoading || !variant"
              :loading="countLoading"
              class="h-full w-full rounded-12 bg-primary text-white disabled:opacity-70"
              @click="addToCart"
            >
              <span class="text-16">افزودن به سبد خرید</span>
            </base-btn>
          </div>
        </base-col>
      </base-row>

      <!-- Items in cart -->
      <base-row v-else no-gutters>
        <base-col cols="6" class="col-span-6 p-0">
          <product-count-controller
            v-model="vModel"
            :loading="countLoading"
            :variant="variant"
            sizeIcon="20"
            class="h-full"
          />
        </base-col>
        <base-col cols="6" class="col-span-6 p-0">
          <base-btn
            :loading="loading"
            class="h-full w-full rounded-xl bg-primary text-12 text-white"
            @click="routeToCart"
          >
            مشاهده سبد خرید
          </base-btn>
        </base-col>
      </base-row>
    </base-card-text>
  </base-card>
</template>

<script setup>
  const vModel = defineModel({ type: Number, required: true });

  const emit = defineEmits(["update:modelValue", "addToCart"]);

  defineProps({
    variant: {
      type: [Object, undefined],
      default: undefined,
    },
    price: {
      type: String,
      default: "",
    },
    /**
     * the offerPrice of the item
     */
    offerPrice: {
      type: String,
      default: "",
    },
    /**
     * the onSale of the item
     */

    onSale: {
      type: Boolean,
      default: false,
    },

    // border: {
    //   type: Boolean,
    //   default: false,
    // },

    loading: {
      type: Boolean,
      default: false,
    },
    countLoading: {
      type: Boolean,
      default: false,
    },
  });

  const router = useRouter();

  const routeToCart = () => {
    router.push("/cart");
  };

  const addToCart = () => {
    emit("addToCart");
  };
</script>

<style lang="scss" scoped></style>
