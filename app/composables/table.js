import moment from "jalali-moment";
import { getNestedProperty } from "@/utils/array";
import { getStatusByName } from "@/utils/statuses";

export const useTable = () => {
  /**
   * Determines the color for a table item based on the header configuration.
   * @param item - The table row item
   * @param header - The column header configuration
   * @returns The color string (defaults to 'primary')
   */
  const getColor = (item, header) => {
    if (header.type === "status" || header.value?.includes("status"))
      return getStatusByName(getValue(item, header))?.color ?? "primary";

    const color = header.attrs?.color;

    if (typeof color !== "function") return color ?? "primary";

    return color(item);
  };

  /**
   * Retrieves the formatted value for a table cell based on header configuration.
   * @param item - The table row item
   * @param header - The column header configuration
   * @param columnIdx - The column index
   * @param itemIdx - The row index
   * @returns The formatted value
   */
  const getValue = (item, header, columnIdx, itemIdx) => {
    if (
      header.conditionalValue &&
      typeof header.conditionalValue === "function"
    ) {
      return header.conditionalValue(item, itemIdx);
    } else if (header.value.includes(".")) {
      const property = getNestedProperty(item, header.value);

      return property
        ? getValueFromType(property, header)
        : (header.default ?? "-");
    } else if (item[header.value]) {
      return getValueFromType(item[header.value], header);
    }

    return header.default ?? "-";
  };

  /**
   * Formats a value based on the header type (e.g., price, date).
   * @param text - The raw value
   * @param header - The column header configuration
   * @returns The formatted value with optional prefix/postfix
   */
  const getValueFromType = (text, header) => {
    let finalText = "";

    switch (header?.type) {
      case "price":
        finalText = new Intl.NumberFormat().format(text);
        if (!header.postfix) header.postfix = "تومان";
        break;

      case "date":
        finalText = moment(new Date(text)).format(
          header.dateFormat || "HH:mm jYYYY/jMM/jDD",
        );
        break;

      default:
        finalText = text;
        break;
    }

    finalText = (finalText + "")?.trim() || "-";

    if (header.prefix)
      finalText = `<small>${header.prefix}</small> ${finalText}`;

    if (header.postfix) finalText += ` <small>${header.postfix}</small>`;

    return finalText;
  };

  return {
    getColor,
    getValue,
    getValueFromType,
  };
};
