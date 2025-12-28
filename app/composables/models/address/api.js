import { useGlobalApi } from "@/composables/models/globalApi";

const model = "address";

/**
 * @typedef {Object} addressApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingAddress - Indicates if address is loading
 * @property {Ref<Object>}    address - address data
 * @property {Ref<Array>}     addresses - address list
 * @property {Ref<number>}    addressesPage - current page for address list (if it's noPaginated)
 * @property {Ref<number>}    addressesPagesLength - address list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingAddress - set loading
 *
 * @property {function}       getAddress - get a single address
 * @property {function}       getAddresses - get a list of addresses
 * @property {function}       getUserAddresses - get a list addresses which are created by current user
 * @property {function}       getAllAddresses - get a noPaginated list of addresses
 * @property {function}       createAddress - create a address
 * @property {function}       updateAddress - update a address
 * @property {function}       destroyAddress - delete a address
 */

/**
 * @returns {addressApi} - An object with properties and functions based on the model
 */

export const useAddressApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
