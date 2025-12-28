<template>
  <div class="product-box-item-6 h-420 cursor-pointer">
    <v-hover>
      <template #default="{ isHovering, props }">
        <nuxt-link :to="pageAddress">
          <div
            v-bind="$display.mdAndUp && props"
            class="card h-full"
            :class="isHovering ? 'card-hover' : ''"
          >
            <div class="card-inner">
              <div
                class="item-product card-front relative h-full cursor-pointer rounded-16 bg-white p-3 md:p-4 lg:p-7"
              >
                <div v-if="discountRate" class="absolute left-10 top-0">
                  <div class="width-fit relative">
                    <base-img
                      :src="offerTag"
                      :width="$display.smAndDown ? 32 : 44"
                      class="z-1"
                    />
                    <div
                      class="expand absolute right-0 top-0 flex items-center justify-center"
                    >
                      <span class="center text-12 text-white md:text-17"
                        >{{ discountRate }}%</span
                      >
                    </div>
                  </div>
                </div>
                <base-row
                  class="transition-box align-space-between flex h-full items-center md:items-start"
                >
                  <base-col
                    cols="6"
                    md="12"
                    class="flex items-center justify-center pl-0 sm:items-start md:pb-0 md:pl-3"
                  >
                    <base-img
                      :src="img"
                      :aspect-ratio="1 / 1"
                      :max-width="$display.smAndDown ? '180px' : ''"
                      class="rounded-16"
                    />
                  </base-col>
                  <base-col
                    cols="6"
                    md="12"
                    class="ailgn-start justify-space-between flex flex-col pb-0 pr-3 sm:pb-4 md:py-0"
                  >
                    <div
                      class="height-50 mb-3 mt-0 text-right md:mt-6 md:text-center"
                    >
                      <b
                        class="lg-text-18 two-leading-text text-14 font-extrabold leading-24 text-dark-gray md:text-17"
                        >{{ title }}</b
                      >
                    </div>
                    <div
                      v-if="$display.smAndDown"
                      class="align-content-center mb-3 flex h-56 flex-wrap items-center justify-start gap-1 md:mt-5"
                    >
                      <span
                        v-if="isSpecial"
                        class="product-special-bg rounded-16 px-2 py-1 text-11 leading-18 text-white md:px-4 md:py-2 md:text-14"
                      >
                        ویژه
                      </span>
                      <span
                        class="secondary-bg rounded-16 px-2 py-1 text-11 leading-18 text-white md:px-4 md:py-2 md:text-14"
                        >{{ sell }} فروش</span
                      >
                      <span
                        class="secondary-bg rounded-16 px-2 py-1 text-11 leading-18 text-white md:px-4 md:py-2 md:text-14"
                      >
                        {{ score }} امتیاز</span
                      >
                    </div>
                    <div
                      class="h-43 flex w-full flex-col-reverse items-start sm:mt-4 md:items-center md:pb-4"
                    >
                      <div class="text-center">
                        <span
                          class="two-leading-text text-16 font-extrabold leading-25 text-dark-gray md:text-18"
                        >
                          {{ offerPrice ? offerPriceFormated : priceFormated }}
                          تومان
                        </span>
                      </div>
                      <div v-if="offerPrice" class="mx-auto mb-1 text-center">
                        <span
                          class="text-decoration-leading-through product-text-text two-leading-text soft-black-text text-13 font-semibold leading-18 md:text-16"
                        >
                          {{ priceFormated }} تومان
                        </span>
                      </div>
                    </div>
                  </base-col>
                  <base-col v-if="$display.smAndDown" cols="12" class="pt-0">
                    <base-btn
                      variant="solo"
                      :rounded="$display.smAndDown ? '12px' : '16px'"
                      class="secondary-bg mt-3 w-full text-justify text-14 font-normal leading-16 sm:text-16 sm:leading-20"
                      color="white"
                      :to="pageAddress"
                    >
                      مشاهده و خرید
                    </base-btn>
                  </base-col>
                </base-row>
              </div>
              <div
                class="transition-detail expand card-back absolute right-0 top-0"
              >
                <div v-if="discountRate" class="absolute left-10 top-0">
                  <base-img :src="offerTag" :width="44" class="z-1" />
                  <div
                    class="expand absolute right-0 top-0 flex items-center justify-center"
                  >
                    <span class="center text-12 text-white md:text-17"
                      >{{ discountRate }}%</span
                    >
                  </div>
                </div>
                <div
                  class="expand blu-background justify-space-between flex flex-col rounded-16 p-3"
                  :style="backgroundImageStyle"
                >
                  <div class="mt-8 text-right sm:text-center">
                    <b
                      class="two-leading-text height-62 text-16 font-extrabold leading-31 text-white sm:text-20"
                      >{{ title }}</b
                    >
                  </div>
                  <div
                    v-if="desc"
                    class="height-72 px-5 text-15 font-normal text-white"
                    v-html="desc"
                  />
                  <div
                    class="flex flex-wrap items-center justify-start gap-1 sm:justify-center md:mt-5"
                  >
                    <span
                      v-if="isSpecial"
                      class="product-special-bg rounded-16 px-2 py-1 text-12 leading-18 text-white sm:px-4 sm:py-2 sm:text-14"
                    >
                      ویژه
                    </span>
                    <span
                      class="white-bg rounded-16 px-2 py-1 text-12 font-normal leading-18 text-primary sm:px-4 sm:py-2 sm:text-14"
                      >{{ sell }} فروش</span
                    >
                    <span
                      class="white-bg rounded-16 px-2 py-1 text-12 font-normal leading-18 text-primary sm:px-4 sm:py-2 sm:text-14"
                    >
                      {{ score }} امتیاز</span
                    >
                  </div>
                  <div class="flex flex-col gap-3">
                    <div>
                      <div
                        class="h-43 flex w-full flex-col-reverse items-start sm:mt-4 md:items-center"
                      >
                        <div class="text-center">
                          <span
                            class="two-leading-text white-text text-16 font-extrabold leading-25 md:text-18"
                          >
                            {{
                              offerPrice ? offerPriceFormated : priceFormated
                            }}
                            تومان
                          </span>
                        </div>
                        <div v-if="offerPrice" class="mx-auto mb-1 text-center">
                          <span
                            class="text-decoration-leading-through two-leading-text white-text text-13 font-semibold leading-18 md:text-16"
                          >
                            {{ priceFormated }} تومان
                          </span>
                        </div>
                      </div>
                      <div class="pt-0">
                        <base-btn
                          variant="solo"
                          :rounded="$display.smAndDown ? '12px' : '16px'"
                          class="white-bg mt-3 w-full text-justify text-14 font-extrabold sm:text-16"
                          color=""
                          :to="pageAddress"
                          :height="50"
                        >
                          مشاهده و خرید
                        </base-btn>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nuxt-link>
      </template>
    </v-hover>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * this is the image address
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * this is the title
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * this is the description
       */
      desc: {
        type: String,
        default: null,
      },

      /**
       * total product sales
       */
      sell: {
        type: Number,
        required: true,
      },

      /**
       * score of the product
       */
      score: {
        type: Number,
        required: true,
      },

      /**
       * the original price of the product
       */
      price: {
        type: String,
        required: true,
      },

      /**
       * discounted price of the product
       */
      offerPrice: {
        type: String,
        default: null,
      },

      /**
       * This sets the product is special or not
       */
      isSpecial: {
        type: Boolean,
        default: false,
      },

      /**
       * go to new product detail by this url
       */
      pageAddress: {
        type: String,
        default: "#",
      },
    },

    data() {
      return {
        page: `/products/${this.pageAddress}`,
        offerTag: "/img/products/offer-tag.svg",
      };
    },

    computed: {
      priceFormated() {
        return new Intl.NumberFormat().format(this.price);
      },

      offerPriceFormated() {
        return new Intl.NumberFormat().format(this.offerPrice);
      },

      backgroundImageStyle() {
        return {
          backgroundImage: `linear-gradient(1.62deg, rgba(114, 141, 253, 0.9) 14.96%, rgba(81, 67, 208, 0.9) 47.5%), url(${this.img})`,
        };
      },

      discountRate() {
        return this.offerPrice
          ? Math.round(((this.price - this.offerPrice) / this.price) * 100)
          : null;
      },
    },
  };
</script>

<style lang="scss">
  .item-product .base-btn__content {
    font-weight: 400 !important;
  }
  .item-product .opacity-0 {
    opacity: 0;
  }

  .product-box-item-6 .base-btn {
    font-weight: 700 !important;
  }
  .height-72 {
    /* height: 68px;
    overflow: hidden; */
  }

  .height-72 p:first-child {
    display: -webkit-box;
    -webkit-leading-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .height-72 :not(:first-child) {
    display: none;
  }

  .h-56 {
    min-height: 86px;
  }
  .h-43 {
    min-height: 66px;
  }

  @media screen and (min-width: 960px) {
    .product-box-item-6 .base-btn {
      font-weight: 700 !important;
    }
    .product-box-item-6 .base-btn__content {
      color: var(--primary) !important;
    }
  }
  @media screen and (min-width: 1280px) {
    .h-420 {
      height: 425px;
    }
  }
  @media screen and (min-width: 1500px) {
    .h-420 {
      height: auto;
    }
  }
</style>

<style scoped lang="scss">
  .item-product {
    transition: all 0.5s ease;
  }

  .transition-box {
    transition: all 0.2s ease;
  }
  .transition-detail {
    transition: all 0.5s ease;
  }

  .blu-background {
    background-size: cover;
    background-position: center;
    backdrop-filter: blur(2px);
  }

  .height-62 {
    height: 62;
  }

  .z-1 {
    z-index: 1;
  }
  .left-10 {
    left: 40px;
  }

  .height-50 {
    height: 50px;
  }

  .center {
    top: 11px;
    right: 12px;
    z-index: 2;
  }

  .width-fit {
    width: fit-content;
  }

  @media screen and (max-width: 960px) {
    .center {
      top: 8px;
      right: 10%;
      z-index: 2;
    }
    .left-10 {
      right: 10px;
    }
  }
  @media screen and (max-width: 600px) {
    .item-product .fit-width {
      width: fit-content;
    }
  }

  .card {
    perspective: 800px;
  }

  .card-inner {
    width: 100%;
    height: 100%;
    transition: transform 0.6s;
    transform-style: preserve-3d;
    -webkit-transform-style: preserve-3d;
    position: relative;
  }

  .card-hover .card-inner {
    transform: rotateY(180deg);
    -moz-transform: rotateY(180deg);
  }

  .card-front,
  .card-back {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    backface-visibility: hidden;
  }

  .card-back {
    transform: rotateY(180deg);
  }
</style>
