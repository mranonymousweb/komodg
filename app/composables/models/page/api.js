import { useGlobalApi } from "@/composables/models/globalApi";

const model = "page";

/**
 * @typedef {Object} pageApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingPage - Indicates if page is loading
 * @property {Ref<Object>}    page - page data
 * @property {Ref<Array>}     pages - page list
 * @property {Ref<number>}    pagesPage - current page for page list (if it's noPaginated)
 * @property {Ref<number>}    pagesPagesLength - page list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingPage - set loading
 * @property {function}       getProducts - get products page
 * @property {function}       getLandingProducts - get a list of products landing page
 * @property {function}       getProductsCategory - get products category page
 * @property {function}       getProductPage - get data of forms for create product
 *
 */

/**
 * @returns {pageApi} - An object with properties and functions based on the model
 */

export const usePageApi = (withSeo = true) => {
  const modelApi = useGlobalApi(model);

  if (withSeo) {
    const metaData = computed(
      () =>
        modelApi.page.value?.seoSettings?.value ||
        modelApi.page.value?.seo ||
        modelApi.page.value ||
        {},
    );

    useSeoMeta({
      title: () => metaData.value?.meta_title,
      description: () => metaData.value?.meta_desc || "ویانا سیستم",
      keywords: () =>
        metaData.value?.meta_keywords?.join?.(", ") ||
        metaData.value?.meta_keywords,
    });

    useHead(() => ({
      title: metaData.value?.meta_title,
      meta: [
        {
          name: "description",
          content: metaData.value?.meta_desc || "ویانا سیستم ",
          tagPriority: 15,
        },
      ],
    }));
  }

  return {
    ...modelApi,

    getProducts: async () => {
      const response = await modelApi.call("getProducts");

      if (response.failed) return;

      modelApi.page.value = response.data;

      return response;
    },
    getLandingProducts: async () => {
      const response = await modelApi.call("getLandingProduct");

      if (response.failed) return;

      modelApi.pages.value = response.data;
      // modelApi.productsPagesLength.value = response.data;

      return response;
    },
    getProductsCategory: async (url) => {
      const response = await modelApi.call("getProductsCategory", { url });

      if (response.failed) return;

      modelApi.page.value = response.data;

      return response;
    },

    getProductPage: async (url) => {
      const response = await modelApi.call("getProductPage", { url });

      if (response.failed) return;

      modelApi.page.value = response.data;

      return response;
    },
  };
};
