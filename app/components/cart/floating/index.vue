<template>
  <div
    class="relative inline-block max-h-[60vh] max-w-[450px] rounded-12 bg-transparent"
  >
    <div class="group px-6">
      <!-- <nuxt-icon :name="icon" size="25" /> -->
      <div class="relative">
        <base-img
          contain
          :src="icon"
          alt="Cart"
          width="25px"
          height="25px"
          class="cursor-pointer"
        />
        <div
          v-if="cartStore?.total_count > 0"
          class="absolute -right-1 -top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-tomato text-center"
        >
          <span class="h-full w-full text-10 text-white">
            {{ cartStore?.total_count }}
          </span>
        </div>
      </div>

      <div
        class="invisible absolute left-0 mt-2 max-h-[60vh] w-[480px] scale-95 overflow-y-auto rounded-12 border border-primary bg-white opacity-0 shadow-lg transition-all duration-200 ease-in-out group-hover:visible group-hover:scale-100 group-hover:opacity-100"
      >
        <cart-floating-item
          :loading="cartStore?.loading"
          :products="cartStore?.variations"
          :totalPrice="cartStore?.total_price"
          @remove="remove"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
  import { useCartStore } from "@/stores/cart";

  defineProps({
    icon: {
      type: String,
      // default: "base:basket",
      default: "/icons/basket.svg",
    },
  });

  const cartStore = useCartStore();

  const remove = async () => {
    await cartStore.destroy(cartStore.id);
  };
</script>

<style scoped lang="scss">
  ::-webkit-scrollbar {
    height: 2px;
    width: 4px;
  }
  ::-webkit-scrollbar-track {
    background: red;
    opacity: 0.7;
  }
  ::-webkit-scrollbar-thumb {
    background: #ff5733;
    border-radius: 50px;
  }
</style>
