import { useGlobalApi } from "@/composables/models/globalApi";

const model = "dashboard";

/**
 * @typedef {Object} dashboardApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingDashboard - Indicates if dashboard is loading
 * @property {Ref<Object>}    dashboard - dashboard data
 * @property {Ref<Array>}     dashboards - dashboard list
 * @property {Ref<number>}    dashboardsPage - current page for dashboard list (if it's noPaginated)
 * @property {Ref<number>}    dashboardsPagesLength - dashboard list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getDashboard - get a single dashboard
 * @property {function}       getDashboards - get a list of dashboards
 * @property {function}       getUserDashboards - get a list dashboards which are created by current user
 * @property {function}       getAllDashboards - get a noPaginated list of dashboards
 * @property {function}       createDashboard - create a dashboard
 * @property {function}       updateDashboard - update a dashboard
 * @property {function}       destroyDashboard - delete a dashboard
 * @property {function}       getReservations - list of reservations
 */

/**
 * @returns {dashboardApi} - An object with properties and functions based on the model
 */

export const useDashboardApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    getReservations: async () => {
      const response = await modelApi.call("getReservations", {});

      if (response.failed) return;

      modelApi.dashboards.value = response.data;

      return response;
    },
  };
};
