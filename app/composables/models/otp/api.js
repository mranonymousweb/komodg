import { useGlobalApi } from "@/composables/models/globalApi";

const model = "otp";

/**
 * @typedef {Object} otpApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingOtp - Indicates if otp is loading
 * @property {Ref<Object>}    otp - otp data
 * @property {Ref<Array>}     otps - otp list
 * @property {Ref<number>}    otpPage - current page for otp list (if it's noPaginated)
 * @property {Ref<number>}    otpPagesLength - otp list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingOtp - set loading
 *
 * @property {function}       getOtp - get a single otp
 * @property {function}       getOtps - get a list of otps
 * @property {function}       getAllOtps - get a noPaginated list of otps
 * @property {function}       createOtp - create a otp
 * @property {function}       updateOtp - update a otp
 * @property {function}       destroyOtp - delete a otp
 */

/**
 * @returns {otpApi} - An object with properties and functions based on the model
 */

export const useOtpApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
