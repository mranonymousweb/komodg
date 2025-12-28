import { colors } from "./colors";

const breakpointVariants = ["", "xs:", "sm:", "md:", "lg:", "xl:"];

const flexColumns = breakpointVariants.reduce(
  (arr, current) => [
    ...arr,
    ...Array(12)
      .fill("")
      .map((_, i) => `${current}w-${i + 1}/12`),
  ],
  [],
);

const gridColumns = breakpointVariants.reduce(
  (arr, current) => [
    ...arr,
    ...Array(12)
      .fill("")
      .map((_, i) => `${current}grid-cols-${i + 1}`),
  ],
  [],
);

const orders = breakpointVariants.reduce(
  (arr, current) => [
    ...arr,
    ...Array(12)
      .fill("")
      .map((_, i) => `${current}order-${i + 1}`),
  ],
  [],
);

const alignJustify = [""]
  .map((variant) =>
    ["justify", "align"].map((prefix) =>
      [
        "start",
        "end",
        "center",
        "baseline",
        "between",
        "around",
        "stretch",
      ].map((postfix) => `${variant}${prefix}-${postfix}`),
    ),
  )
  .flat(2);

const generateColors = () => {
  const result = [];

  const colorsPostfix = Object.keys(colors);
  const colorsModifiers = ["hover"];

  colorsModifiers.forEach((modifier) => {
    ["bg", "text"].forEach((prefix) => {
      colorsPostfix.forEach((postfix) => {
        result.push(`${prefix}-${postfix}`);
        result.push(`${modifier}:${prefix}-${postfix}`);

        if (prefix != "bg") return;

        result.push(`${prefix}-${postfix}/10`);
        result.push(`${modifier}:${prefix}-${postfix}/20`);
      });
    });
  });

  ["btn", "badge"].forEach((prefix) => {
    colorsPostfix.forEach((postfix) => {
      result.push(`${prefix}-${postfix}`);
    });
  });

  return result;
};

const colorClasses = generateColors();

export const safelist = [
  ...flexColumns,
  ...gridColumns,
  ...orders,
  ...alignJustify,
  ...colorClasses,
];
