export const getErrorText = (error) =>
  (error.response?.status && errors[error.response?.status] != undefined) ||
  (typeof error == "number" && errors[error] != undefined)
    ? errors[error?.response?.status || error]
    : Array.isArray(error.response?.data) && error.response?.data?.length
      ? error.response.data[0]
      : error?.response?.data?.message ||
        error.response?.data?.msg ||
        error?.response?.msg ||
        error?.response?.data ||
        error?.response ||
        error + "" ||
        "مشکلی پیش آمده لطفا مجدد تلاش کنید";

export const generateResponse = (response) => {
  return {
    ...response,
    failed: false,
    data: response?.data,
    status: response?.status || 200,
  };
};

export const generateError = (error, hasToast = true) => {
  console.log("error", error);
  if (hasToast && !import.meta.server) showErrorMessage(error);

  return {
    ...error,
    failed: true,
    data: error?.response?.data || error.data || error,
    status:
      error?.response?.status ||
      error.response?.data?.statusCode ||
      error.data?.statusCode ||
      error.data?.status ||
      400,
  };
};
