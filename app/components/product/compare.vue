<template>
  <nuxt-link :to="`/products/${code}/${slug}`">
    <elements-image-box-item-35
      :items="items"
      :itemKey="itemKey"
      :imgKey="imgKey"
      :isLiked="isLiked"
      :loadingWishlist="loadingWishlist"
      :isOrdered="!!variantCountComputed"
      :loadingOrder="cartStore.loading"
      :loading="loading"
      @toggleWishList="toggleWishList"
      @toggleOrder="toggleOrder"
      @close="removeCompare"
    />
  </nuxt-link>
</template>

<script setup>
  ///// imports /////
  import { useWishlistApi } from "@/composables/models/wishlist/api";
  import { useCartStore } from "@/stores/cart";
  import { useCompareStore } from "@/stores/compare";

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["update:modelValue", "remove"]);

  const props = defineProps({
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
    variant: {
      type: [String, Array, Object],
      default: () => {},
    },
    modelValue: {
      type: [Object, Array],
      default: () => {},
    },
    slug: {
      type: String,
      default: "",
    },
    code: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////
  const { createWishlist, destroyTypeWishlist, loadingWishlist } =
    useWishlistApi();

  const cartStore = useCartStore();
  const route = useRoute();
  const count = ref(0);
  const compareStore = useCompareStore();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const toggleWishList = async () => {
    if (props.modelValue?.is_liked) {
      await destroyTypeWishlist(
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
  };

  const variantCountComputed = computed(() => {
    const res = cartStore.getProductCartCount(props.variant?.id);

    return res;
  });

  const addToCart = async () => {
    const response = await cartStore.addOrSet({
      count: +count.value == 0 ? "0" : +count.value || 1,
      variant: {
        ...props.variant,
        id: props.variant?.id,
      },
    });

    if (response.failed) return;
  };

  const toggleOrder = () => {
    if (variantCountComputed.value) {
      count.value = 0;
      addToCart();
    } else {
      count.value = 1;
      addToCart();
    }
  };

  const removeCompare = () => {
    compareStore.toggleId(props.slug);
    emit("remove");
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
