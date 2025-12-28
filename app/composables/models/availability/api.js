import { useGlobalApi } from "@/composables/models/globalApi";

const model = "availability";

/**
 * @typedef {Object} availabilityApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingAvailability - Indicates if availability is loading
 * @property {Ref<Object>}    availability - availability data
 * @property {Ref<Array>}     availabilities - availability list
 * @property {Ref<number>}    availabilitiesPage - current page for availability list (if it's noPaginated)
 * @property {Ref<number>}    availabilitiesPagesLength - availability list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingAvailability - set loading
 *
 * @property {function}       getAvailability - get a single availability
 * @property {function}       getAvailabilities - get a list of availabilities
 * @property {function}       getUserAvailabilities - get a list availabilities which are created by current user
 * @property {function}       getAllAvailabilities - get a noPaginated list of availabilities
 * @property {function}       createAvailability - create a availability
 * @property {function}       updateAvailability - update a availability
 * @property {function}       destroyAvailability - delete a availability
 */

/**
 * @returns {availabilityApi} - An object with properties and functions based on the model
 */

export const useAvailabilityApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
