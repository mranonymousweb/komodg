import { useGlobalApi } from "@/composables/models/globalApi";

const model = "menu";

/**
 * @typedef {Object} MenuApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingMenu - Indicates if menu is loading
 * @property {Ref<Object>}    menu - menu data
 * @property {Ref<Array>}     menus - menu list
 * @property {Ref<number>}    menuPage - current page for menu list (if it's noPaginated)
 * @property {Ref<number>}    menuPagesLength - menu list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingMenu - set loading
 *
 * @property {function}       getMenu - get a single menu
 * @property {function}       getMenus - get a list of menus
 * @property {function}       getAllMenus - get a noPaginated list of menus
 * @property {function}       createMenu - create a menu
 * @property {function}       updateMenu - update a menu
 * @property {function}       destroyMenu - delete a menu
 */

/**
 * @returns {MenuApi} - An object with properties and functions based on the model
 */

export const useMenuApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
