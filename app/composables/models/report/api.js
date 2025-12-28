import { useGlobalApi } from "@/composables/models/globalApi";

const model = "report";

/**
 * @typedef {Object} reportApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingReport - Indicates if report is loading
 * @property {Ref<Object>}    report - report data
 * @property {Ref<Array>}     reports - report list
 * @property {Ref<number>}    reportsPage - current page for report list (if it's noPaginated)
 * @property {Ref<number>}    reportsPagesLength - report list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getReport - get a single report
 * @property {function}       getReports - get a list of reports
 * @property {function}       getUserReports - get a list reports which are created by current user
 * @property {function}       getAllReports - get a noPaginated list of reports
 * @property {function}       createReport - create a report
 * @property {function}       updateReport - update a report
 * @property {function}       destroyReport - delete a report
 */

/**
 * @returns {reportApi} - An object with properties and functions based on the model
 */

export const useReportApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
