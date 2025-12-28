import { useGlobalApi } from "@/composables/models/globalApi";

const model = "coupon";

/**
 * @typedef {Object} couponApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCoupon - Indicates if coupon is loading
 * @property {Ref<Object>}    coupon - coupon data
 * @property {Ref<Array>}     coupons - coupon list
 * @property {Ref<number>}    couponsPage - current page for coupon list (if it's noPaginated)
 * @property {Ref<number>}    couponsPagesLength - coupon list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getCoupon - get a single coupon
 * @property {function}       getCoupons - get a list of coupons
 * @property {function}       getUserCoupons - get a list coupons which are created by current user
 * @property {function}       getAllCoupons - get a noPaginated list of coupons
 * @property {function}       createCoupon - create a coupon
 * @property {function}       updateCoupon - update a coupon
 * @property {function}       destroyCoupon - delete a coupon
 * @property {function}       checkCoupon - check a coupon
 */

/**
 * @returns {couponApi} - An object with properties and functions based on the model
 */

export const useCouponApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    checkCoupon: async (slug, data, params = {}) => {
      const response = await modelApi.call("check", slug, data, params);

      if (response.failed) return response;

      modelApi.models.value = response.data;

      return response;
    },
  };
};
