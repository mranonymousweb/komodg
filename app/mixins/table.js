import moment from "jalali-moment";
import { getNestedProperty } from "@/utils/array";
import { getStatusByName } from "@/utils/statuses";

export const table = {
  methods: {
    getColor(item, header) {
      if (header.type == "status" || header.value?.includes("status"))
        return getStatusByName(this.getValue(item, header))?.color ?? "primary";

      const color = header.attrs?.color;
      if (typeof color != "function") return color ?? "primary";

      return color(item);
    },
    getValue(item, header, columnIdx, itemIdx) {
      if (
        header.conditionalValue &&
        typeof header.conditionalValue == "function"
      ) {
        return header.conditionalValue(item, itemIdx);
      } else if (header.value.includes(".")) {
        const property = getNestedProperty(item, header.value);

        return property
          ? this.getValueFromType(property, header)
          : (header.default ?? "-");
      } else if (item[header.value])
        return this.getValueFromType(item[header.value], header);
      else return header.default ?? "-";
    },
    getValueFromType(text, header) {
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
    },
  },
};
