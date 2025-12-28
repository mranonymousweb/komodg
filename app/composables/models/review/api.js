import { useGlobalApi } from "@/composables/models/globalApi";

const model = "review";

/**
 * @typedef {Object} reviewApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingReview - Indicates if review is loading
 * @property {Ref<Object>}    review - review data
 * @property {Ref<Array>}     reviews - review list
 * @property {Ref<number>}    reviewsPage - current page for review list (if it's noPaginated)
 * @property {Ref<number>}    reviewsPagesLength - review list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingReview - set loading
 *
 * @property {function}       getReview - get a single review
 * @property {function}       getReviews - get a list of reviews
 * @property {function}       getUserReviews - get a list reviews which are created by current user
 * @property {function}       getAllReviews - get a noPaginated list of reviews
 * @property {function}       createReview - create a review
 * @property {function}       updateReview - update a review
 * @property {function}       destroyReview - delete a review
 * @property {function}       getReviewProduct - get a review product
 * @property {function}       createTypeReview
 */

/**
 * @returns {reviewApi} - An object with properties and functions based on the model
 */

export const useReviewApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    getReviewProduct: async (slug, page = 1) => {
      const response = await modelApi.call("getReviewProduct", slug, {
        page,
      });

      if (response.failed) return;

      modelApi.reviews.value = response.data;

      return response;
    },
    createTypeReview: async (data, type) => {
      const response = await modelApi.call("createType", data, type);

      if (response.failed) return;

      // modelApi.models.value = response.data
      showMessage(1007);

      return response;
    },
  };
};
