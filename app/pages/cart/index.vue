<template>
  <div>
    <!-- Cart section -->
    <section class="gi-cart-section py-[40px] max-[767px]:py-[30px]">
      <h2 class="hidden">سبد خرید</h2>
      <div
        class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap">
          <!-- Sidebar Area Start -->
          <div
            class="gi-cart-rightside w-full px-[12px] min-[992px]:w-[33.33%]"
          >
            <cart-summery-content :cart="cartStore" />
          </div>
          <div
            v-if="cartStore.variations.length"
            class="gi-cart-leftside w-full px-[12px] max-[991px]:mt-[30px] min-[992px]:w-[66.66%]"
          >
            <!-- cart content Start -->
            <cart-summery
              :variations="cartStore?.variations"
              @remove="remove"
              @routeToCheckout="routeToCheckout"
            />
            <!-- cart content End -->
          </div>
          <div
            v-else
            class="gi-cart-leftside w-full px-[12px] max-[991px]:mt-[30px] min-[992px]:w-[66.66%]"
          >
            <base-no-item>
              <p class="mt-1 text-14 text-dark-gray">
                سبد خرید شما خالی است!
              </p>
            </base-no-item>
          </div>
        </div>
      </div>
    </section>
    <div>
      <cart-product />
    </div>
  </div>
</template>

<script setup>
  import { useCartStore } from "@/stores/cart";
  import { useCartApi } from "@/composables/models/cart/api";
  import { useUserStore } from "@/stores/user";

  const cartStore = useCartStore();
  const { getCart } = useCartApi();
  const router = useRouter();
  const userStore = useUserStore();

  const remove = async (variant) => {
    try {
      await cartStore.addOrSet({
        variant: variant,
        count: "0",
      });
      // Show success message
      toast.success("با موفقیت حذف شد");
    } catch (error) {
      // Handle error
      showError(error);
    } finally {
      getCart();
    }
  };

  const routeToCheckout = () => {
    if (!userStore.isLoggedIn) {
      toast.warning("برای ادامه فرآیند لطفا ابتدا وارد سایت شوید");
      router.push({
        path: "/login",
        query: { from: "/cart/checkout" },
      });

      return;
    }

    router.push("/cart/checkout");
  };
</script>
