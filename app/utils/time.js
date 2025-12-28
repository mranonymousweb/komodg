import moment from "jalali-moment";

export function getUnixDifferenceTimeFromNow(datetime) {
  if (!datetime) return null;

  const givenDate = moment(new Date(datetime)).unix();
  const now = moment().unix();

  return now - givenDate;
}

export function getDifferenceTimeFromNow(datetime, unit = "days") {
  if (!datetime) return null;

  const givenDate = moment(new Date(datetime));
  const now = moment();

  return now.diff(givenDate, unit);
}

export function getEnglishDate(datetime) {
  const enDate = moment(datetime).locale("en").format("YYYY/MM/DD");
  moment.locale("fa");

  return enDate;
}

export function formatDatetime(datetime, format = "jYYYY/jMM/jDD") {
  if (!datetime) return;
  try {
    return moment(new Date(datetime)).format(format);
  } catch {
    return "invalid";
  }
}

export function formatTimeAgo(datetime) {
  if (!datetime) return null;

  const units = [
    { name: "ثانیه", key: "second", limit: 60 },
    { name: "دقیقه", key: "minute", limit: 60 },
    { name: "ساعت", key: "hour", limit: 24 },
    { name: "روز", key: "day", limit: 7 },
    { name: "هفته", key: "week", limit: 4 },
    { name: "ماه", key: "month", limit: 12 },
    { name: "سال", key: "year", limit: Infinity },
  ];

  for (let i = 0; i < units.length; i++) {
    const diff = getDifferenceTimeFromNow(datetime, units[i].key);

    if (diff <= units[i].limit) return `${diff} ${units[i].name} پیش`;
  }
}
