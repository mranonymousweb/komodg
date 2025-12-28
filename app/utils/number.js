export const formatNumber = (number) => {
  return new Intl.NumberFormat().format(+number);
};

export function numberToPersian(n) {
  if (n === 0) return "صفر";

  const units = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه"];

  const teens = [
    "ده",
    "یازده",
    "دوازده",
    "سیزده",
    "چهارده",
    "پانزده",
    "شانزده",
    "هفده",
    "هجده",
    "نوزده",
  ];

  const tens = [
    "",
    "ده",
    "بیست",
    "سی",
    "چهل",
    "پنجاه",
    "شصت",
    "هفتاد",
    "هشتاد",
    "نود",
  ];

  const hundreds = [
    "",
    "صد",
    "دویست",
    "سیصد",
    "چهارصد",
    "پانصد",
    "ششصد",
    "هفتصد",
    "هشتصد",
    "نهصد",
  ];

  const scales = ["", "هزار", "میلیون", "میلیارد", "تریلیون"];

  function convertThreeDigits(n) {
    if (n === 0) return "";
    const parts = [];
    const hundred = Math.floor(n / 100);
    const remainder = n % 100;

    if (hundred > 0) parts.push(hundreds[hundred]);
    if (remainder > 0) {
      if (remainder >= 10 && remainder < 20) {
        parts.push(teens[remainder - 10]);
      } else {
        const ten = Math.floor(remainder / 10);
        const unit = remainder % 10;
        if (ten > 0) parts.push(tens[ten]);
        if (unit > 0) parts.push(units[unit]);
      }
    }

    return parts.join(" و ") || "";
  }

  const groups = [];

  while (n > 0) {
    groups.push(n % 1000);
    n = Math.floor(n / 1000);
  }

  const groupStrings = [];

  for (let i = 0; i < groups.length; i++) {
    const groupValue = groups[i];
    if (groupValue === 0) continue;
    const converted = convertThreeDigits(groupValue);

    if (converted) {
      const scaleIndex = i;
      const scale = scaleIndex < scales.length ? scales[scaleIndex] : "";
      const groupStr = `${converted} ${scale}`.trim();
      groupStrings.push(groupStr);
    }
  }

  let finalStr = groupStrings.reverse().join(" و ");
  finalStr = finalStr.replace(/^یک هزار\b/, "هزار");

  return finalStr;
}
