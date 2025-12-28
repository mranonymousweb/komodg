import { defineStore } from "pinia";
import { ref, reactive } from "vue";
import { postPrepare } from "@/utils/form-handler";
import { generateError, generateResponse } from "@/constants/response-handler";
import { useServices } from "@/services";
import { useCartApi } from "@/composables/models/cart/api";
import { useCouponApi } from "@/composables/models/coupon/api";
import { showErrorMessage, showMessage } from "@/utils/messages";

export const useCartStore = defineStore("cart", () => {
  const services = useServices();
  const { updateCart } = useCartApi();
  const { checkCoupon } = useCouponApi();

  const loading = ref(false);

  const address = {};
  const payTypeId = null;
  const sendTypeId = null;

  const state = reactive({
    coupon: null,
    coupon_id: null,
    id: null,
    variations: [],
    status: null,
    address_id: null,
    storage_id: null,
    total_count: null,
    send_type: null,
    pay_type: null,
    send_price: null,
    total_price: null,
    create_by: null,
    tax_price: null,
    payable_price: null,
    discount_price: null,
  });

  const setData = (cart) => {
    Object.keys(cart).forEach((key) => {
      if (cart[key] != null) {
        state[key] = cart[key];
      }
    });
  };

  const removeData = () => {
    loading.value = false;
    Object.keys(state).forEach((key) => {
      state[key] = key === "variations" ? [] : null;
    });
  };

  const get = async () => {
    try {
      loading.value = true;

      const response = await services.cart.get(null, {
        storage_id: state.storage_id,
      });

      setData(response.data);

      return generateResponse(response);
    } catch (error) {
      return generateError(error);
    } finally {
      loading.value = false;
    }
  };

  const destroy = async (cartId) => {
    try {
      loading.value = true;

      const response = await services.cart.destroy(cartId);

      removeData();

      return generateResponse(response);
    } catch (error) {
      return generateError(error);
    } finally {
      loading.value = false;
    }
  };

  const setCoupon = async ({ cart_id, coupon_code }) => {
    try {
      // check coupon
      const resCheck = await checkCoupon(coupon_code);
      console.log("resCheck", resCheck);

      if (resCheck.failed) return showErrorMessage(612);

      // set coupon if it is valid
      const response = await updateCart(resCheck.id, cart_id);
      showMessage(1001);

      setData(response.data);

      return generateResponse(response);
    } catch (error) {
      return generateError(error);
    }
  };

  const getProductCartCount = (variantId) => {
    const variant = state.variations?.find(
      (val) => val.variant.id == variantId,
    );

    return variant?.count;
  };

  const addOrSet = async ({ count = 1, variant = {}, user = undefined }) => {
    try {
      loading.value = true;

      const product = {
        count: count,
        variant_id: variant.id,
        create_by: user,
      };

      const data = postPrepare(product);

      if (state.storage_id == null) {
        const response = await services.cart.create(data);

        setData(response.data);

        return generateResponse(response);
      } else {
        data.append("storage_id", state.storage_id);

        const response = await services.cart.update(data, state.id);

        setData(response.data);

        return generateResponse(response);
      }
    } catch (error) {
      return generateError(error);
    } finally {
      loading.value = false;
    }
  };

  return {
    persist: true,
    // disabled: true,

    loading,
    ...toRefs(state),
    setData,
    removeData,
    get,
    destroy,
    setCoupon,
    getProductCartCount,
    addOrSet,
    address,
    payTypeId,
    sendTypeId,
  };
});
