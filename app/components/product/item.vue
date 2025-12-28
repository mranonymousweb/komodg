<template>
  <elements-product-box-item-10
    v-if="vertical"
    :img="img"
    :name="title"
    :isSale="isSale"
    :desc="desc"
    :offerPrice="totalPrice"
    :price="price"
    :slug="slug"
    :code="code"
    :loadingOrder="cartStore.loading"
    @order="toggleOrder"
  />
  <elements-product-box-item-11
    v-else
    :img="img"
    :title="title"
    :categories="categories"
    :totalPrice="totalPrice"
    :price="price"
    :isSale="isSale"
    :rate="rate"
    :isLiked="vModel.is_liked"
    :isOrdered="!!variantCountComputed"
    :loadingWishlist="loadingWishlist"
    :loadingOrder="cartStore.loading"
    :saleDeadline="saleDeadline"
    :location="location"
    :createdAt="createdAt"
    :saleStart="saleStart"
    :isButtons="isButtons"
    :code="code"
    :count="productCount"
    :slug="slug"
    :status="status"
    :hexColors="hexColors"
    :colors="colors"
    :hasBtn="hasBtn"
    data-aos="fade-up"
    data-aos-duration="500"
    :data-aos-delay="100 * (idx + 1)"
    :removeLoading="loadingProduct"
    @toggleWishList="toggleWishList"
    @order="toggleOrder"
    @compare="toggleCompare"
    @edit="$router.push('/products/edit/' + props?.code)"
    @remove="remove"
  />
</template>

<script setup>
  ///// imports /////
  import { useCartStore } from "@/stores/cart";

  import { useCompareStore } from "@/stores/compare";
  import { useWishlistApi } from "@/composables/models/wishlist/api";
  import { useProductApi } from "@/composables/models/product/api";

  const vModel = defineModel({
    type: [Array, Object],
    default: () => [],
  });

  const emit = defineEmits(["toggleWishlist", "get"]);
  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  const props = defineProps({
    /**
     *
     */
    img: {
      type: [String, Object],
      default: "",
    },
    /**
     *
     */

    title: {
      type: String,
      default: "",
    },
    /**
     *
     */
    categories: {
      type: [Array, Object],
      default: () => [],
    },
    /**
     *
     */
    totalPrice: {
      type: String,
      default: "",
    },
    /**
     *
     */
    price: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    createdAt: {
      type: String,
      default: "",
    },
    /**
     *
     */
    isSale: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    rate: {
      type: [String, Number],
      default: "",
    },
    /**
     *
     */
    variant: {
      type: [String, Array, Object],
      default: () => ({}),
    },
    /**
     *
     */
    isButtons: {
      type: Boolean,
      default: true,
    },
    code: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
    vertical: {
      type: Boolean,
      default: false,
    },

    saleDeadline: {
      type: String,
      default: "",
    },

    saleStart: {
      type: String,
      default: "",
    },
    productCount: {
      type: [Number, String],
      default: 0,
    },
    status: {
      type: String,
      default: "",
    },
    desc: {
      type: String,
      default: "",
    },
    hexColors: {
      type: String,
      default: "",
    },
    colors: {
      type: String,
      default: "",
    },
    hasBtn: {
      type: Boolean,
      default: false,
    },
    idx: {
      type: [Number, String],
      default: 0,
    },
  });

  ///// refs /////
  const { createWishlist, loadingWishlist } = useWishlistApi();
  const { destroyProduct, loadingProduct } = useProductApi();

  const cartStore = useCartStore();
  const compareStore = useCompareStore();
  const count = ref(0);

  // const route = useRoute();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const toggleWishList = async () => {
    const data = postPrepare({
      product_slug: vModel.value?.slug,
    });

    const res = await createWishlist(data, undefined, false);

    vModel.value.is_liked = res.data?.data?.is_liked;

    if (res.data?.data?.is_liked) {
      showMessage(1021);
    } else {
      showMessage(1020);
    }

    emit("toggleWishlist");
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

    if (response.failed) return response;
  };

  const toggleOrder = async () => {
    count.value = variantCountComputed.value ? 0 : 1;
    const res = await addToCart();
    if (res?.failed) return showErrorMessage(638);
    showMessage(variantCountComputed.value ? 1010 : 1011);
  };

  /* eslint-disable */
  const toggleCompare = () => {
    compareStore.toggleId(vModel.value?.slug);
  };

  const remove = async () => {
    const res = await destroyProduct(props.code);

    if (res.failed) return;

    emit("get");
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
