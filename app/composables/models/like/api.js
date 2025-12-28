import { useGlobalApi } from "@/composables/models/globalApi";

const model = "like";

/**
 * @typedef {Object} likeApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingLike - Indicates if like is loading
 * @property {Ref<Object>}    like - like data
 * @property {Ref<Array>}     likes - like list
 * @property {Ref<number>}    likesPage - current page for like list (if it's noPaginated)
 * @property {Ref<number>}    likesPagesLength - like list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getLike - get a single like
 * @property {function}       getLikes - get a list of likes
 * @property {function}       getUserLikes - get a list likes which are created by current user
 * @property {function}       getAllLikes - get a noPaginated list of likes
 * @property {function}       createLike - create a like
 * @property {function}       updateLike - update a like
 * @property {function}       destroyLike - delete a like
 * @property {function}       toggleLike - like and unlike
 */

/**
 * @returns {likeApi} - An object with properties and functions based on the model
 */

export const useLikeApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    toggleLike: async (slug, type) => {
      const response = await modelApi.call("toggleLike", slug, type);

      if (response.failed) return;

      modelApi.likes.value = response.data;

      return response;
    },
  };
};
