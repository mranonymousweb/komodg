import { useGlobalApi } from "@/composables/models/globalApi";

const model = "withdraw";

/**
 * @typedef {Object} withdrawApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingWithdraw - Indicates if withdraw is loading
 * @property {Ref<Object>}    withdraw - withdraw data
 * @property {Ref<Array>}     withdraws - withdraw list
 * @property {Ref<number>}    withdrawsPage - current page for withdraw list (if it's noPaginated)
 * @property {Ref<number>}    withdrawsPagesLength - withdraw list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getWithdraw - get a single withdraw
 * @property {function}       getWithdraws - get a list of withdraws
 * @property {function}       getUserWithdraws - get a list withdraws which are created by current user
 * @property {function}       getAllWithdraws - get a noPaginated list of withdraws
 * @property {function}       createWithdraw - create a withdraw
 * @property {function}       updateWithdraw - update a withdraw
 * @property {function}       destroyWithdraw - delete a withdraw
 */

/**
 * @returns {withdrawApi} - An object with properties and functions based on the model
 */

export const useWithdrawApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
