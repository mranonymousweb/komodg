import { useGlobalApi } from "@/composables/models/globalApi";

const model = "charge";

/**
 * @typedef {Object} chargeApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCharge - Indicates if charge is loading
 * @property {Ref<Object>}    charge - charge data
 * @property {Ref<Array>}     charges - charge list
 * @property {Ref<number>}    chargesPage - current page for charge list (if it's noPaginated)
 * @property {Ref<number>}    chargesPagesLength - charge list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingCharge - set loading
 *
 * @property {function}       getCharge - get a single charge
 * @property {function}       getCharges - get a list of charges
 * @property {function}       getUserCharges - get a list charges which are created by current user
 * @property {function}       getAllCharges - get a noPaginated list of charges
 * @property {function}       createCharge - create a charge
 * @property {function}       updateCharge - update a charge
 * @property {function}       destroyCharge - delete a charge
 * @property {function}       chargePay - pay a charge
 */

/**
 * @returns {chargeApi} - An object with properties and functions based on the model
 */

export const useChargeApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    chargePay: async (value) => {
      const response = await modelApi.call("pay", value);

      if (response.failed) return;

      // modelApi.charge.value = response.data;

      return response;
    },
  };
};
