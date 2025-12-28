import { useGlobalApi } from "@/composables/models/globalApi";

const model = "media";

/**
 * @typedef {Object} mediaApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingMedia - Indicates if media is loading
 * @property {Ref<Object>}    media - media data
 * @property {Ref<Array>}     medias - media list
 * @property {Ref<number>}    mediasPage - current page for media list (if it's noPaginated)
 * @property {Ref<number>}    mediasPagesLength - media list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingMedia - set loading
 *
 * @property {function}       getMedia - get a single media
 * @property {function}       getMedias - get a list of medias
 * @property {function}       getUserMedias - get a list medias which are created by current user
 * @property {function}       getAllMedias - get a noPaginated list of medias
 * @property {function}       createMedia - create a media
 * @property {function}       updateMedia - update a media
 * @property {function}       destroyMedia - delete a media
 * @property {function}       createMediaUpload - create a medias
 *
 */

/**
 * @returns {mediaApi} - An object with properties and functions based on the model
 */

export const useMediaApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    uploadMedia: async (data, params, onUploadProgress = null) => {
      const response = await modelApi.call(
        "upload",
        data,
        params,
        onUploadProgress,
      );

      if (response.failed) return;

      modelApi.media.value = response.data;

      return response;
    },
  };
};
