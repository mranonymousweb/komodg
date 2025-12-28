<template>
  <div class="flex gap-3">
    <product-count-controller
      v-if="count"
      v-model="count"
      :variant="{
        ...selectedVaraint,
        id: selectedVaraint?.variant_id || '',
      }"
      contentClass="!w-[130px]"
      class="!w-fit"
    />
    <elements-buttons-item-6
      :quantity="quantity"
      :loadingAddToCart="cartStore.loading"
      :loadingWishlist="loadingWishlist"
      :isLicked="modelValue?.is_liked"
      :btnTxt="count ? 'مشاهده سبد خرید' : 'اضافه به سبد خرید'"
      :isbuttons="isbuttons"
      @addToCard="checkCard"
      @clickWishlist="toggleWishList"
      @toggleCompare="toggleCompare"
    />
  </div>
</template>

<script setup>
  ///// imports /////
  import { useWishlistApi } from "@/composables/models/wishlist/api";
  import { useCartStore } from "@/stores/cart";
  import { useCompareStore } from "@/stores/compare";
  import { useUserStore } from "@/stores/user";

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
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
    quantity: {
      type: [String, Number],
      default: "",
    },

    modelValue: {
      type: [Array, Object],
      default: () => [],
    },
    /**
     *
     */
    selectedVaraint: {
      type: [Array, Object],
      default: () => [],
    },
  });

  ///// refs /////
  const { createWishlist, destroyTypeWishlist, loadingWishlist } =
    useWishlistApi();

  const router = useRouter();
  const userStore = useUserStore();

  const route = useRoute();
  const cartStore = useCartStore();
  const count = ref(0);
  const compareStore = useCompareStore();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const getVariantCount = async () => {
    const res = await cartStore.getProductCartCount(
      props.selectedVaraint?.variant_id,
    );

    count.value = res;

    return res;
  };

  const addToCart = async () => {
    // if (!props.variantFormRef.validate()) return showErrorMessage(600);
    const response = await cartStore.addOrSet({
      count: +count.value == 0 ? "0" : +count.value || 1,
      variant: props.selectedVaraint,
    });

    if (response.failed) return;
    getVariantCount();
  };

  const checkCard = () => {
    if (count.value) {
      router.push("/cart");

      return;
    }

    count.value++;
    addToCart();
  };

  const toggleWishList = async () => {
    try {
      if (!userStore.user?.id) throw 602;
      if (props.modelValue.is_liked) {
        await await destroyTypeWishlist(
          route.params?.slug || props.modelValue?.slug,
          "products",
        );

        const updatedValue = {
          ...props.modelValue,
          is_liked: false,
        };

        emit("update:modelValue", updatedValue);
        showMessage(1005);
      } else {
        const data = postPrepare({
          product_slug: props.modelValue?.slug,
        });

        await createWishlist(data);
        const updatedValue = {
          ...props.modelValue,
          is_liked: true,
        };

        emit("update:modelValue", updatedValue);
      }
    } catch (error) {
      console.log("error", error);
      showErrorMessage(error);
    }
  };

  const toggleCompare = () => {
    compareStore.toggleId(props.modelValue?.slug || route.params?.slug);
  };

  ///// watchers /////
  watch(
    () => props.selectedVaraint?.id,
    () => {
      getVariantCount();
    },
  );

  ///// lifecycle /////
  onMounted(() => getVariantCount());
</script>
