import { useGlobalApi } from "@/composables/models/globalApi";

const model = "faq";

/**
 * @typedef {Object} faqApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingFaq - Indicates if faq is loading
 * @property {Ref<Object>}    faq - faq data
 * @property {Ref<Array>}     faqs - faq list
 * @property {Ref<number>}    faqsPage - current page for faq list (if it's noPaginated)
 * @property {Ref<number>}    faqsPagesLength - faq list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingFaq - set loading
 *
 * @property {function}       getFaq - get a single faq
 * @property {function}       getFaqs - get a list of faqs
 * @property {function}       getUserFaqs - get a list faqs which are created by current user
 * @property {function}       getAllFaqs - get a noPaginated list of faqs
 * @property {function}       createFaq - create a faq
 * @property {function}       updateFaq - update a faq
 * @property {function}       destroyFaq - delete a faq
 */

/**
 * @returns {faqApi} - An object with properties and functions based on the model
 */

export const useFaqApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
