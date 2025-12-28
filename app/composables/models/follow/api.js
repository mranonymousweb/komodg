import { useGlobalApi } from "@/composables/models/globalApi";

const model = "follow";

/**
 * @typedef {Object} followApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingFollow - Indicates if follow is loading
 * @property {Ref<Object>}    follow - follow data
 * @property {Ref<Object>}    isFollowed - has follow or not (boolean data)
 * @property {Ref<Array>}     follows - follow list
 * @property {Ref<number>}    followsPage - current page for follow list (if it's noPaginated)
 * @property {Ref<number>}    followsPagesLength - follow list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getFollow - get a single follow
 * @property {function}       getFollows - get a list of follows
 * @property {function}       getUserFollows - get a list follows which are created by current user
 * @property {function}       getAllFollows - get a noPaginated list of follows
 * @property {function}       createFollow - create a follow
 * @property {function}       updateFollow - update a follow
 * @property {function}       destroyFollow - delete a follow
 */

/**
 * @returns {followApi} - An object with properties and functions based on the model
 */

export const useFollowApi = () => {
  const modelApi = useGlobalApi(model);
  const isFollowed = ref(false);

  return {
    ...modelApi,
    isFollowed,

    getIsFollowed: async (params) => {
      const response = await modelApi.call("getIsFollowed", params);

      if (response.failed) return;

      isFollowed.value = response.data?.is_followed || false;

      return response;
    },
    toggleFollowed: async (data) => {
      const response = await modelApi.call("toggleFollowed", data);

      if (response.failed) return;

      modelApi.follow.value = response.data;

      return response;
    },
  };
};
