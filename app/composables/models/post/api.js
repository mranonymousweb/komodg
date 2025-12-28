import { useGlobalApi } from "@/composables/models/globalApi";
import { useServices } from "@/services";

const model = "post";

/**
 * @typedef {Object} postApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingPost - Indicates if post is loading
 * @property {Ref<Object>}    post - post data
 * @property {Ref<Array>}     posts - post list
 * @property {Ref<Array>}     popular - Popular post list
 * @property {Ref<number>}    postsPage - current page for post list (if it's noPaginated)
 * @property {Ref<number>}    postsPagesLength - post list (if it's noPaginated)
 * @property {Ref<number>}    relatedPosts - post list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingPost - set loading
 *
 * @property {function}       getRelatedPost - get a single post popular
 * @property {function}       getPopularPost - get a single post popular
 * @property {function}       getPost - get a single post
 * @property {function}       getCategoryPost - get a Category Post
 * @property {function}       getPosts - get a list of posts
 * @property {function}       getUserPosts - get a list posts which are created by current user
 * @property {function}       getAllPosts - get a noPaginated list of posts
 * @property {function}       createPost - create a post
 * @property {function}       updatePost - update a post
 * @property {function}       destroyPost - delete a post
 * @property {function}       increaseView
 */

/**
 * @returns {postApi} - An object with properties and functions based on the model
 */

export const usePostApi = () => {
  const modelApi = useGlobalApi(model);
  const popular = ref([]);
  const relatedPosts = ref([]);

  return {
    ...modelApi,
    popular,
    relatedPosts,

    getCategoryPost: async (slug) => {
      const response = await modelApi.call("getPostCategory", slug, {});

      if (response.failed) return;

      modelApi.posts.value = response.data.data;

      return response;
    },

    getRelatedPost: async (slug) => {
      const response = await modelApi.call("getRelatedPost", slug, {});

      if (response.failed) return;

      relatedPosts.value = response.data;

      return response;
    },

    getPopularPost: async () => {
      const response = await modelApi.call("getPopular", {});

      if (response.failed) return;

      popular.value = response.data;

      return response;
    },

    increaseView: async (slug) => {
      const services = useServices();
      const { call } = useRequest(services.post.increaseView);
      const response = await call(slug);

      if (response.failed) return;

      return response;
    },
  };
};
