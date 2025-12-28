// base-col validator
export const colsValidator = (val) => {
  if (val === "auto" || val === "") return true;

  val = +val;

  return val >= 1 && val <= 12;
};

// base-col order validator
export const orderValidator = (val) => {
  return (
    !val ||
    val === "first" ||
    val === "last" ||
    (typeof val === "number" && val >= 0 && val <= 12) ||
    (typeof val === "string" && +val >= 0 && +val <= 12)
  );
};
