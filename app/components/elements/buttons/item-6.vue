<template>
  <div class="gi-single-qty m-[-5px] flex w-full">
    <div class="gi-single-cart">
      <base-btn
        type="button"
        class="gi-btn-1 btn btn-primary relative m-[5px] flex h-[40px] min-w-[160px] items-center justify-center rounded-[5px] border-[0] bg-[#4b5966] px-[15px] py-[10px] text-center text-[14px] font-semibold tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-primary hover:text-[#fff]"
        :loading="loadingAddToCart"
        @click="emit('addToCard')"
      >
        {{ btnTxt }}
      </base-btn>
    </div>
    <div v-if="isbuttons" class="flex">
      <div class="gi-single-wishlist group m-[5px] h-full">
        <base-btn
          class="gi-btn-group wishlist ease flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] text-dark-gray transition-all delay-[0s] duration-[0.3s] group-hover:border-primary group-hover:bg-primary"
          title="علاقه مندی ها"
          :loading="loadingWishlist"
          @click="() => emit('clickWishlist')"
        >
          <nuxt-icon
            :name="isLicked ? 'mdi-cards-heart' : 'mdi-cards-heart-outline'"
            size="24"
            :class="isLicked ? 'text-primary' : 'text-[#4b5966]'"
            xccclass="fi-rr-heart !static transition-all duration-[0.3s] ease-in-out group-hover:!text-white leading-[0]"
          />
        </base-btn>
      </div>
      <div class="gi-single-wishlist group m-[5px] h-full">
        <base-btn
          class="gi-btn-group wishlist ease flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] text-dark-gray transition-all delay-[0s] duration-[0.3s] group-hover:border-primary group-hover:bg-primary group-hover:text-white"
          title="مقایسه محصول"
          @click="() => emit('toggleCompare')"
        >
          <nuxt-icon
            name="mdi:repeat"
            size="24"
            class="fi-rr-eye !static leading-[0] text-[#4b5966] transition-all duration-[0.3s] ease-in-out group-hover:text-white"
          />
        </base-btn>
      </div>
      <!--
      <base-dialog v-model="isShow" contentClass="!max-w-[1000px]">
        <elements-box-item-40
          :img="img"
          :title="title"
          :totalPrice="totalPrice"
          :mrtPrice="mrtPrice"
          :desc="desc"
          @close="close"
        />
      </base-dialog> -->
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["addToCard", "clickWishlist", "toggleCompare"]);

  defineProps({
    /**
     *
     */
    btnTxt: {
      type: String,
      default: "اضافه به سبد خرید",
    },
    /**
     *
     */
    isbuttons: {
      type: Boolean,
      default: true,
    },

    /**
     *
     */
    loadingWishlist: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    loadingAddToCart: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    isLicked: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////
  // const isShow = ref(false);

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>

<style lang="scss">
  .form-text-field-input-class {
    input {
      @apply text-center;
    }
  }
</style>
