<template>
  <div
    class="gi-compare-col relative mr-[-1px] block h-full w-[314px] min-w-[314px] border-[1px] border-solid border-[#eee] max-[1399px]:w-[280px] max-[1399px]:min-w-[280px] max-[991px]:w-[251px] max-[991px]:min-w-[251px]"
  >
    <base-btn
      class="remove-compare-product !absolute right-0 top-0 z-[5] !min-h-0 leading-[15px]"
      :class="loading ? '!cursor-wait' : '!cursor-pointer'"
      variant="text"
      :loading="loading"
      @click.prevent="() => emit('close')"
    >
      <nuxt-icon
        name="mdi-close"
        size="30"
        class="svg_img !size-7 h-[15px] w-[15px] text-20 opacity-[0.5] transition-all duration-[0.3s] ease-in-out"
        alt="close"
      />
    </base-btn>
    <div
      class="gi-compare-cell relative flex items-center border-b-[1px] border-solid border-[#eee] px-[15px] py-[10px]"
    >
      <div
        class="list flex h-full max-h-[221px] min-h-[221px] w-full items-center justify-center"
      >
        <base-img
          :src="getValue(items?.[0], imgKey)"
          alt="تصویرکالا"
          class="m-auto h-[200px]"
          max-height="200px"
        />
        <div
          class="gi-action absolute left-[0] right-[0] top-[50%] translate-y-[-50%] opacity-[0] transition-all duration-[0.3s] ease-in-out max-[991px]:bottom-[3px] max-[991px]:top-auto max-[991px]:transform-none max-[991px]:opacity-[1]"
        >
          <ul class="flex flex-row items-center justify-center">
            <li class="m-[2px]">
              <base-btn
                class="gi-btn-group wishlist group/wishlist flex h-[40px] !min-h-0 w-[40px] items-center justify-center rounded-[5px] bg-[#4b5966] transition-all duration-[0.3s] ease-in-out hover:bg-[#5caf90]"
                title="اضافه به علاقه مندی"
                :loading="loadingWishlist"
                @click.prevent="() => emit('toggleWishList', item)"
              >
                <nuxt-icon
                  :name="
                    isLiked ? 'mdi-cards-heart' : 'mdi-cards-heart-outline'
                  "
                  size="24"
                  :class="
                    isLiked ? 'bg-red-500 text-primary' : 'text-[#4b5966]'
                  "
                  class="fi-rr-heart text-[18px] leading-[0] text-[#fff] transition-all duration-[0.3s] ease-in-out group-hover/wishlist:text-white"
                />
              </base-btn>
            </li>
            <li class="m-[2px]">
              <base-btn
                href="javascript:void(0)"
                title="Add To Cart"
                class="gi-btn-group add-to-cart group/order flex h-[40px] !min-h-0 w-[40px] items-center justify-center rounded-[5px] bg-[#4b5966] transition-all duration-[0.3s] ease-in-out hover:bg-[#5caf90]"
                :loading="loadingOrder"
                @click.prevent="() => emit('toggleOrder')"
              >
                <nuxt-icon
                  :name="isOrdered ? 'mdi:basket' : 'mdi:basket-outline'"
                  class="fi-rr-shopping-basket text-[18px] leading-[0] text-[#fff] transition-all duration-[0.3s] ease-in-out group-hover/order:text-white"
                  :class="isOrdered ? 'text-primary' : 'text-[#4b5966]'"
                  size="24"
                />
              </base-btn>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div
      class="gi-compare-cell relative flex h-16 items-center border-b-[1px] border-solid border-[#eee] px-[15px] py-[10px]"
    >
      <p
        class="!rtl m-[0] ml-1 overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-light leading-[28px] tracking-[0.02rem] text-[#777]"
      >
        {{ getValue(items?.[1]) }}
      </p>
    </div>
    <div
      v-for="(item, index) in items?.slice(2)"
      :key="index"
      class="gi-compare-cell relative flex h-16 items-center border-b-[1px] border-solid border-[#eee] px-[15px] py-[10px]"
    >
      <p
        v-for="(spec, j) in item"
        :key="`spec${j}`"
        class="!rtl m-[0] ml-1 overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-light leading-[28px] tracking-[0.02rem] text-[#777]"
      >
        {{ getValue(spec, itemKey)
        }}{{ item?.length > 1 && item?.length != j + 1 ? "," : "" }}
      </p>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["toggleWishList", "toggleOrder", "close"]);

  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    itemKey: {
      type: String,
      default: null,
    },
    imgKey: {
      type: String,
      default: null,
    },
    isLiked: {
      type: Boolean,
      default: false,
    },
    loadingWishlist: {
      type: Boolean,
      default: false,
    },
    isOrdered: {
      type: Boolean,
      default: false,
    },
    loadingOrder: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const getValue = (item, key) => (key ? item?.[key] : item);

  ///// watchers /////

  ///// lifecycle /////
</script>
