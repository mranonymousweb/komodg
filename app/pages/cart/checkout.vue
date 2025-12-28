<template>
  <div>
    <section
      class="gi-checkout-section py-[40px] text-[14px] max-[767px]:py-[30px]"
    >
      <div
        class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap">
          <!-- Sidebar Area Start -->
          <div
            class="gi-checkout-rightside w-full px-[12px] min-[992px]:w-[33.33%]"
          >
            <cart-checkout-sidebar :cartStore="cartStore" />
          </div>
          <div
            class="gi-checkout-leftside w-full px-[12px] max-[991px]:mt-[30px] min-[992px]:w-[66.66%]"
          >
            <cart-checkout />
          </div>
        </div>
      </div>
    </section>
    <div>
      <cart-product :products="products" />
    </div>
  </div>
</template>

<script setup>
  import { useCartStore } from "@/stores/cart";

  const cartStore = useCartStore();
</script>
