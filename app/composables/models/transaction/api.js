import { useGlobalApi } from "@/composables/models/globalApi";

const model = "transaction";

/**
 * @typedef {Object} transactionApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingTransaction - Indicates if transaction is loading
 * @property {Ref<Object>}    transaction - transaction data
 * @property {Ref<Array>}     transactions - transaction list
 * @property {Ref<number>}    transactionsPage - current page for transaction list (if it's noPaginated)
 * @property {Ref<number>}    transactionsPagesLength - transaction list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingTransaction - set loading
 *
 * @property {function}       getTransaction - get a single transaction
 * @property {function}       getTransactions - get a list of transactions
 * @property {function}       getUserTransactions - get a list transactions which are created by current user
 * @property {function}       getAllTransactions - get a noPaginated list of transactions
 * @property {function}       createTransaction - create a transaction
 * @property {function}       updateTransaction - update a transaction
 * @property {function}       destroyTransaction - delete a transaction
 */

/**
 * @returns {transactionApi} - An object with properties and functions based on the model
 */

export const useTransactionApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    getUserTransaction: async () => {
      const response = await modelApi.call("getUser");

      if (response.failed) return;

      modelApi.transactions.value = response.data;

      return response;
    },
  };
};
