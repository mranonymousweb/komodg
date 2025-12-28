import { useGlobalApi } from "@/composables/models/globalApi";

const model = "reserve";

/**
 * @typedef {Object} reserveApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingReserve - Indicates if reserve is loading
 * @property {Ref<Object>}    reserve - reserve data
 * @property {Ref<Array>}     reserves - reserve list
 * @property {Ref<number>}    reservesPage - current page for reserve list (if it's noPaginated)
 * @property {Ref<number>}    reservesPagesLength - reserve list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getReserve - get a single reserve
 * @property {function}       getReserves - get a list of reserves
 * @property {function}       getUserReserves - get a list reserves which are created by current user
 * @property {function}       getAllReserves - get a noPaginated list of reserves
 * @property {function}       createReserve - create a reserve
 * @property {function}       updateReserve - update a reserve
 * @property {function}       destroyReserve - delete a reserve
 * @property {function}       reserveProduct - reserve a product
 * @property {function}       deletedReservation - deleted a reserve
 * @property {function}       confirmReservation - confirm a reserve
 * @property {function}       cancelReservation - cancel a reserve
 * @property {function}       borrowProduct
 * @property {function}       returnProduct
 * @property {function}       createQuestion - Get only review questions
 * @property {function}       submitReviewQuestions
 * @property {function}       payReservation
 */

/**
 * @returns {reserveApi} - An object with properties and functions based on the model
 */

export const useReserveApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    reserveProduct: async (data) => {
      const response = await modelApi.call("reserve", data);

      if (response.failed) return;

      showMessage(1012);

      return response;
    },

    deletedReservation: async (data) => {
      const response = await modelApi.call("deletedReservation", data);

      if (response.failed) return;

      return response;
    },

    confirmReservation: async (data) => {
      const response = await modelApi.call("confirmReservation", data);

      if (response.failed) return;

      return response;
    },

    cancelReservation: async (data) => {
      const response = await modelApi.call("cancelReservation", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },

    borrowProduct: async (data) => {
      const response = await modelApi.call("borrowProduct", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },

    returnProduct: async (data) => {
      const response = await modelApi.call("returnProduct", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },

    createQuestion: async () => {
      const response = await modelApi.call("createQuestion", {});

      if (response.failed) return;

      modelApi.reserves.value = response.data;

      return response;
    },

    submitReviewQuestions: async (data) => {
      const response = await modelApi.call("submitReviewQuestions", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },

    payReservation: async (data) => {
      const response = await modelApi.call("payReservation", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },
  };
};
