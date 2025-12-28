<template>
  <v-hover v-slot="{ hover }">
    <v-card
      elevation="0"
      :width="width"
      class="cursor-pointer overflow-hidden rounded-16"
      max-height="362px"
      @click.prevent="$router.push(`/products/${productSlug}`)"
    >
      <v-card-text class="p-2">
        <div v-if="onSale" class="text-left">
          <v-chip color="red" dark x-small>تخفیف ویژه</v-chip>
        </div>

        <div class="m-1">
          <base-img
            :src="hover ? hoveredImg : image"
            class="my-5"
            width="100%"
            height="150px"
            cover
          />
        </div>

        <v-expand-transition>
          <div
            class="transition-fast-in-fast-out relative m-0 pt-4"
            :class="{ 'hovered-box': hover }"
          >
            <span v-if="hover" class="img-btns flex flex-col">
              <!-- <base-btn icon class="custom-icon light-gray-bg p-1">
                <nuxt-icon small> mdi-layers-triple-outline </nuxt-icon>
              </base-btn> -->

              <base-btn
                icon
                class="custom-icon light-gray-bg mt-1 p-1"
                @click.stop="likeProduct"
              >
                <nuxt-icon v-if="!isLiked" small>mdi-heart-outline</nuxt-icon>
                <nuxt-icon v-else color="red" small>mdi-heart</nuxt-icon>
              </base-btn>
            </span>
            <h4 class="black-text one-leading-text text-15"> {{ title }}</h4>
            <span class="justify-space-between my-1 flex items-center">
              <span class="flex items-center">
                <nuxt-icon x-small :color="!stored ? 'red' : 'var(--green)'">
                  {{ !stored ? "mdi-close" : "mdi-check" }}
                </nuxt-icon>
                <p
                  :class="!stored ? 'red--text' : 'green--text'"
                  class="text-10"
                >
                  {{ stored ? "موجود در انبار" : " موجود نیست" }}
                </p>
              </span>
              <span class="flex items-center">
                <span class="text-9">({{ rate }} از 5)</span>
                <v-rating
                  class="custom-dir"
                  dir="ltr"
                  no-gutters
                  length="5"
                  :model-value="rate"
                  color="orange"
                  x-small
                  readonly
                  dense
                  half-increments
                />
              </span>
            </span>
            <span class="justify-space-between flex items-start">
              <p class="black-text xs-text">شروع قیمت از</p>
              <div class="text-left">
                <p
                  :style="
                    offerPrice
                      ? 'text-decoration: leading-through'
                      : 'text-decoration: none'
                  "
                  class="text-13"
                  >{{ new Intl.NumberFormat().format(price) || "-" }}</p
                >
                <p v-if="!offerPrice" class="text-13">تومان</p>
                <p class="font-weight-bold red-text text-15">
                  {{
                    offerPrice
                      ? new Intl.NumberFormat().format(offerPrice) || "-"
                      : "&nbsp;"
                  }}
                </p>
                <p v-if="offerPrice" class="red-text text-13">تومان</p>
              </div>
            </span>

            <base-btn
              dark
              elevation="0"
              class="mx-0 my-2 w-full rounded-16"
              small
              :class="hover ? 'block' : 'hidden'"
              @click="$router.push(`/products/${productSlug}`)"
            >
              اضافه کردن به سبد خرید
            </base-btn>
          </div>
        </v-expand-transition>
      </v-card-text>
    </v-card>
  </v-hover>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the card
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the image of the product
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
       *  shows if product is exists in store or not
       */
      stored: {
        type: Boolean,
        default: true,
      },

      /**
       * shows if the product is in wishlist or not
       */
      isLiked: {
        type: Boolean,
        default: false,
      },

      /**
       * the rate of the product
       */
      rate: {
        type: Number,
        required: true,
      },

      /**
       * the price of the product
       */
      price: {
        type: String,
        default: "",
      },

      /**
       * the slug of the  product page link
       */
      productSlug: {
        type: String,
        required: true,
      },

      /**
       * the offered price of the product
       */
      offerPrice: {
        type: String,
        default: "",
      },

      /** the flag of the sale */
      onSale: {
        type: Boolean,
        default: false,
      },

      /**
       * the image of the product when is hovered
       */
      hoveredImg: {
        type: [String, undefined],
        default: undefined,
      },
    },

    emits: ["like", "dislike"],

    data() {
      return {
        removeLoading: false,
        loading: false,
      };
    },

    methods: {
      likeProduct() {
        if (!this.isLiked) {
          this.$emit("like");
        } else {
          this.$emit("dislike");
        }
      },
    },
  };
</script>

<style scoped lang="scss">
  .hovered-box {
    border-top: 1px solid black;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    transform: translateY(-40px);

    background-color: white;
  }
  .custom-icon {
    border-radius: 5px;
    border: 1px solid var(--gray);
    box-shadow: 0px -5px 5px rgba(0, 0, 0, 0.1);
    width: 32px;
    height: 32px;
  }
  .img-btns {
    position: absolute;
    top: -45px;
    right: 5px;
  }
</style>

<style lang="scss">
  .v-application--is-rtl .custom-dir.v-rating .nuxt-icon {
    transform: scaleX(1);
  }
</style>
