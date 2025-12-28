<template>
  <v-hover v-slot="{ hover }">
    <v-card
      v-if="loading"
      class="gray-custom-border flex-1 cursor-pointer rounded-lg"
      elevation="0"
      :width="width"
    >
      <v-card-text v-if="flex" class="flex p-2">
        <base-row no-gutters>
          <base-col cols="5">
            <v-skeleton-loader max-height="150px" />
          </base-col>
          <base-col cols="7" class="flex flex-col">
            <v-skeleton-loader type="text" width="50px" class="mr-5 mt-5" />
            <v-skeleton-loader type="list-item-two-line" />
          </base-col>
        </base-row>
      </v-card-text>
      <v-card-text v-else class="p-0">
        <v-skeleton-loader height="150px" />
        <v-skeleton-loader type="text" width="50px" class="mr-5 mt-5" />
        <v-skeleton-loader type="list-item-two-line" />
      </v-card-text>
    </v-card>
    <!-- horizontal card style for when flex prop is true... -->
    <v-card
      v-else-if="flex"
      class="gray-custom-border flex-1 cursor-pointer rounded-lg"
      elevation="0"
      :to="to"
      :ripple="false"
    >
      <v-card-text class="p-2">
        <base-row no-gutters class="relative">
          <base-col cols="12">
            <elements-product-time-progress
              v-if="isDiscountValid"
              :dateTo="dateTo"
              :fromDate="fromDate"
            />
          </base-col>
          <base-col cols="5" class="flex flex-col items-center">
            <base-img :src="image" contain width="100%" :aspect-ratio="1 / 1" />
            <span
              v-if="firstColor || secondColor"
              class="color-picker-pos mt-2 flex items-center p-3"
            >
              <span
                v-if="firstColor"
                class="color-box"
                :style="{ backgroundColor: firstColor }"
              />
              <span
                v-if="secondColor"
                class="color-box my-1"
                :style="{ backgroundColor: secondColor }"
              />
              <span
                class="color-box light-blue-bg flex cursor-pointer items-center justify-center p-1"
              >
                <nuxt-icon color="var(--blue)" small class="elevation-0"
                  >mdi-plus
                </nuxt-icon>
              </span>
            </span>
          </base-col>
          <base-col cols="7">
            <v-chip
              :style="
                isDiscountValid && offerPrice ? 'opacity : 1 ;' : 'opacity : 0;'
              "
              class="white-text rounded-lg"
              x-small
              color="var(--light-red)"
            >
              تخفیف ویژه
            </v-chip>

            <p class="black-text two-leading-text mt-1 text-14 font-semibold">
              {{ title }}
            </p>
            <span v-if="quantity && quantity < 2" class="crimson-text text-12">
              {{ `در انبار موجوده${quantity}` }}
            </span>
            <span class="flex items-center justify-end">
              <p class="gray-text text-10">({{ rate }} از 5)</p>
              <v-rating
                :model-value="rate"
                readonly
                color="yellow"
                small
                length="1"
                class="mt-n1 no-padding"
              />
            </span>

            <div class="flex flex-col items-end">
              <span class="flex items-end">
                <p
                  :class="
                    isDiscountValid && offerPrice
                      ? 'leading-through dark-gray-text text-12'
                      : 'black-text text-14 font-bold'
                  "
                  >{{ new Intl.NumberFormat().format(price) || "-" }}
                </p>
                <p
                  class="mr-1 text-8"
                  :class="
                    isDiscountValid && offerPrice
                      ? 'dark-gray-text'
                      : 'black-text'
                  "
                  >تومان
                </p>
              </span>
              <span
                class="mt-1 flex items-end"
                :style="
                  isDiscountValid && offerPrice
                    ? 'opacity : 1 ;'
                    : 'opacity : 0;'
                "
              >
                <p class="light-red-text text-18 font-extrabold">{{
                  new Intl.NumberFormat().format(offerPrice) || "-"
                }}</p>
                <p class="light-red-text mr-1 text-8">تومان</p>
              </span>
            </div>
          </base-col>
        </base-row>
      </v-card-text>
    </v-card>
    <!-- horizontal card style end -->
    <v-card
      v-else
      class="gray-custom-border relative flex-1 cursor-pointer rounded-lg"
      elevation="0"
      :width="width"
      :to="to"
      :ripple="false"
    >
      <span
        v-if="firstColor || secondColor"
        class="color-picker-pos flex flex-col items-center p-2"
      >
        <span
          v-if="firstColor"
          class="color-box"
          :style="{ backgroundColor: firstColor }"
        />
        <span
          v-if="secondColor"
          class="color-box mt-1"
          :style="{ backgroundColor: secondColor }"
        />
        <span
          class="color-box light-blue-bg mt-1 flex cursor-pointer items-center justify-center p-1"
        >
          <nuxt-icon color="var(--blue)" small class="elevation-0">
            mdi-plus
          </nuxt-icon>
        </span>
      </span>
      <v-card-text class="p-2">
        <span class="relative flex justify-end">
          <v-chip
            :style="
              isDiscountValid && offerPrice ? 'opacity : 1 ;' : 'opacity : 0;'
            "
            class="white-text rounded-lg"
            x-small
            color="var(--light-red)"
            >تخفیف ویژه
          </v-chip>
        </span>
        <div class="mt-1">
          <base-img
            :class="$display.xs ? 'small-img' : 'large-img'"
            :src="image"
            width="100%"
            :aspect-ratio="1 / 1"
            contain
          />
        </div>

        <div class="mt-1 sm:mt-2">
          <p
            class="black-text two-leading-text title-text w-full"
            :class="
              $display.xs
                ? 'text-center text-12 font-bold'
                : 'text-12 font-semibold'
            "
          >
            {{ title }}
          </p>
          <span class="mt-1 flex items-center justify-end">
            <p class="gray-text text-12">({{ rate }} از 5)</p>
            <v-rating
              :model-value="rate"
              readonly
              color="yellow"
              :medium="!$display.xs"
              :small="$display.xs"
              length="1"
              class="mt-n1 no-padding"
            />
          </span>
          <div class="mt-1 flex items-end justify-end">
            <div class="flex flex-col items-end">
              <span class="flex items-end">
                <p
                  :class="
                    isDiscountValid && offerPrice
                      ? 'leading-through dark-gray-text text-12 sm:text-14'
                      : 'black-text text-16 font-bold sm:text-18'
                  "
                  >{{ new Intl.NumberFormat().format(price) || "-" }}
                </p>
                <p
                  class="mr-1"
                  :class="
                    (isDiscountValid && offerPrice
                      ? 'dark-gray-text'
                      : 'black-text',
                    $display.xs ? 'text-8' : 'text-10')
                  "
                  >تومان
                </p>
              </span>
              <span
                class="mt-0 flex items-end sm:mt-1"
                :style="
                  isDiscountValid && offerPrice
                    ? 'opacity : 1 ;'
                    : 'opacity : 0;'
                "
              >
                <p
                  class="light-red-text"
                  :class="
                    $display.xs ? 'text-14 font-bold' : 'text-18 font-bold'
                  "
                  >{{ new Intl.NumberFormat().format(offerPrice) || "-" }}</p
                >
                <p
                  class="light-red-text mr-1"
                  :class="$display.xs ? 'text-8' : 'text-10'"
                  >تومان
                </p>
              </span>
            </div>
          </div>
        </div>
        <v-slide-y-transition>
          <base-btn
            v-if="hover || $display.xs"
            class="light-red-bg custom-btn rounded-lg"
            elevation="0"
            text
            :loading="wishlist ? removeLoading : loading"
            @click.stop="wishlist ? deleteProduct() : goToProduct()"
          >
            <nuxt-icon color="white" medium>
              {{ wishlist ? "mdi-delete-outline" : "mdi-plus" }}
            </nuxt-icon>
          </base-btn>
        </v-slide-y-transition>
      </v-card-text>
    </v-card>
  </v-hover>
</template>

<script>
  export default {
    inject: ["getConfirmation"],
    props: {
      /**
       * the width of the card(better to not to be lower than 180px)
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the url image of the product
       */
      image: {
        type: String,
        required: true,
      },

      /**
       * the name of the product
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the offered price of the product
       */
      offerPrice: {
        type: [String, undefined],
        default: undefined,
      },

      /**
       * the price of the product
       */
      price: {
        type: String,
        required: true,
      },

      /**
       * the last time of the offered price
       */
      dateTo: {
        type: [String, undefined],
        default: undefined,
      },

      /**
       * the date offered price started
       */
      fromDate: {
        type: [String, undefined],
        default: undefined,
      },

      /**
       * the slug of the  product page link
       */
      productSlug: {
        type: String,
        required: true,
      },

      /**
       * the rate of the product
       */
      rate: {
        type: Number,
        required: true,
      },

      /**
       * the loading of the card
       */
      loading: {
        type: Boolean,
        default: false,
      },

      /**
       *  the first color of the product variations
       */
      firstColor: {
        type: String,
        required: true,
      },

      /**
       * the second color of the product variations
       */
      secondColor: {
        type: String,
        required: true,
      },

      /**
       * shows if the product is in wishlist or not
       */
      wishlist: {
        type: Boolean,
        default: false,
      },

      /**
       * has Discount  or not
       */
      isDiscountValid: {
        type: Boolean,
        default: false,
      },

      /**
       * number of products
       */
      quantity: {
        type: Number,
        default: 0,
      },

      /**
       *the link of the card when clicked
       */
      to: {
        type: String,
        default: "",
      },
    },

    emits: ["deleteProduct"],
    data() {
      return {
        removeLoading: false,
        time: 0,
      };
    },

    methods: {
      deleteProduct() {
        this.getConfirmation("آیا از حذف محصول مطمئن هستید؟", async () => {
          this.$emit("deleteProduct");
        });
      },

      goToProduct() {
        this.$router.push(`/products/${this.productSlug}`);
      },
    },
  };
</script>

<style scoped lang="scss">
  .gray-custom-border {
    border: 2px solid var(--tertiary);
  }
  .color-picker-pos {
    position: absolute;
    right: 0;
    z-index: 5;
    top: 0;
  }
  .color-box {
    width: 15px;
    height: 15px;
    border-radius: 4px;
    border: 1px solid var(--tertiary);
  }

  .leading-through {
    text-decoration: leading-through;
  }
  .custom-btn {
    position: absolute;
    right: 10px;
    bottom: 10px;
    z-index: 5;
  }

  .large-img {
    min-height: 160px;
  }
  .small-img {
    min-height: 140px;
  }

  .title-text {
    height: 2.625rem;
  }
</style>

<style lang="scss">
  .base-btn:not(.base-btn--round).v-size--default.custom-btn {
    min-width: 0;
    padding: 0;
    width: 37px;
    height: 37px;
  }

  .no-padding .nuxt-icon {
    padding: 2px;
  }
  .v-progress-linear .custom-progress .v-progress-linear__background {
    background-color: #c5c5c5;
  }
</style>
