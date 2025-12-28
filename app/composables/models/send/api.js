import { useGlobalApi } from "@/composables/models/globalApi";

const model = "send";

/**
 * @typedef {Object} sendApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingSend - Indicates if send is loading
 * @property {Ref<Object>}    send - send data
 * @property {Ref<Array>}     sends - send list
 * @property {Ref<number>}    sendsPage - current page for send list (if it's noPaginated)
 * @property {Ref<number>}    sendsPagesLength - send list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingSend - set loading
 *
 * @property {function}       getSend - get a single send
 * @property {function}       getSends - get a list of sends
 * @property {function}       getUserSends - get a list sends which are created by current user
 * @property {function}       getAllSends - get a noPaginated list of sends
 * @property {function}       createSend - create a send
 * @property {function}       updateSend - update a send
 * @property {function}       destroySend - delete a send
 */

/**
 * @returns {sendApi} - An object with properties and functions based on the model
 */

export const useSendApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
