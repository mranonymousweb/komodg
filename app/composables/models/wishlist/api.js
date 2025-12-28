import { useGlobalApi } from "@/composables/models/globalApi";

const model = "wishlist";

/**
 * @typedef {Object} wishlistApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingWishlist - Indicates if wishlist is loading
 * @property {Ref<Object>}    wishlist - wishlist data
 * @property {Ref<Array>}     wishlists - wishlist list
 * @property {Ref<number>}    wishlistsPage - current page for wishlist list (if it's noPaginated)
 * @property {Ref<number>}    wishlistsPagesLength - wishlist list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingWishlist - set loading
 *
 * @property {function}       getWishlist - get a single wishlist
 * @property {function}       getWishlists - get a list of wishlists
 * @property {function}       getUserWishlists - get a list wishlists which are created by current user
 * @property {function}       getAllWishlists - get a noPaginated list of wishlists
 * @property {function}       createWishlist - create a wishlist
 * @property {function}       updateWishlist - update a wishlist
 * @property {function}       destroyWishlist - delete a wishlist
 * @property {function}       destroyStoryWishlist - delete a wishlist
 * @property {function}       destroyTypeWishlist - delete a wishlist
 * @property {function}       toggleWishList
 *
 */

/**
 * @returns {wishlistApi} - An object with properties and functions based on the model
 */

export const useWishlistApi = () => {
  const modelApi = useGlobalApi(model);

  const destroyTypeWishlist = async (slug, type) => {
    const response = await modelApi.call("destroyType", slug, type);

    if (response.failed) return;

    return response;
  };

  return {
    ...modelApi,
    destroyStoryWishlist: async (storySlug) => {
      const response = await modelApi.call("destroyStory", storySlug);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },
    destroyTypeWishlist,
    toggleWishList: async (slug) => {
      const data = postPrepare({
        product_slug: slug,
      });

      await modelApi.createWishlist(data);

      return true;
    },
  };
};
