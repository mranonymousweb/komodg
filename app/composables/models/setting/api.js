import { useGlobalApi } from "@/composables/models/globalApi";

const model = "setting";

/**
 * @typedef {Object} SettingApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingSetting - Indicates if setting is loading
 * @property {Ref<Object>}    setting - setting data
 * @property {Ref<Array>}     settings - setting list
 * @property {Ref<number>}    settingPage - current page for setting list (if it's noPaginated)
 * @property {Ref<number>}    settingPagesLength - setting list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingSetting - set loading
 *
 * @property {function}       getSetting - get a single setting
 * @property {function}       getSettings - get a list of settings
 * @property {function}       getAllSettings - get a noPaginated list of settings
 * @property {function}       createSetting - create a setting
 * @property {function}       updateSetting - update a setting
 * @property {function}       destroySetting - delete a setting
 */

/**
 * @returns {SettingApi} - An object with properties and functions based on the model
 */

export const useSettingApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
