export const regex = {
  numbers: /(^[0-9|,]*$)/,
  cellphone: /(^09[0-9]*$)/,
  phone: /(^09[0-9]*$)/,
  persian: /(^[آ-ی+\s]*$)/,
  english: /(^[A-Z+a-z+\s]*$)/,
  email:
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
};

export const rules = {
  required: (value) =>
    !!value || typeof value == "number" || "وارد کردن این مورد الزامی است",
  required_price: (value) =>
    value.length > 0 || "وارد کردن این مورد الزامی است",
  array_required: (value) => !!value.length || "وارد کردن این مورد الزامی است",
  // min: (v) => v == null || v.length <= 0 || v.length >= 8 || "حداقل 8 کاراکتر",
  min:
    (character, message = "حداقل 8 کاراکتر") =>
    (v) =>
      v == null ||
      (v + "").length <= 0 ||
      (v + "").length >= character ||
      message,
  min_value: (v) =>
    v == null ||
    v.length <= 0 ||
    v.length >= 16 ||
    "شماره شبا باید 16عدد باشد.",
  min_value_price: (min) => (v) =>
    v == null ||
    parseInt((v + "").split(",").join("")) >= min ||
    `حداقل مبلغ معتبر  ${new Intl.NumberFormat().format(min)} تومان است`,
  min_value_day: (min) => (v) =>
    v == null ||
    parseInt((v + "").split(",").join("")) > min ||
    `حداقل مقدار معتبر ${new Intl.NumberFormat().format(min)} روز است`,
  max_value_day: (max) => (v) =>
    v == null ||
    parseInt((v + "").split(",").join("")) <= max ||
    `حداکثر مقدار معتبر ${new Intl.NumberFormat().format(max)}  است`,
  max:
    (character, message = "روز های وارد شده بیش از حد مجاز است") =>
    (v) =>
      v == null ||
      (Array.isArray(v) ? v : v + "").length <= 0 ||
      (Array.isArray(v) ? v : v + "").length <= character ||
      message,

  national_code: (v) =>
    v == null || v.length == 10 || "کد ملی وارد شده صحیح نیست",
  realNationalCode: (v) => {
    if (
      !/^\d{10}$/.test(v) ||
      v === "0123456789" ||
      v === "9876543210" ||
      v === "0000000000" ||
      v === "1111111111" ||
      v === "2222222222" ||
      v === "3333333333" ||
      v === "4444444444" ||
      v === "5555555555" ||
      v === "6666666666" ||
      v === "7777777777" ||
      v === "8888888888" ||
      v === "9999999999"
    )
      return "کد ملی وارد شده صحیح نیست";
    if (v.length !== 10) return "کد ملی وارد شده صحیح نیست";
    let check = parseInt(v.substr(9), 10);
    let sum = 0;

    for (let i = 0; i < 9; ++i) sum += parseInt(v.substr(i, 1), 10) * (10 - i);

    sum %= 11;

    let res = (sum < 2 && check === sum) || (sum >= 2 && check + sum === 11);

    return res || "کد ملی وارد شده صحیح نیست";
  },
  numeric: (v) =>
    v == null ||
    v.length <= 0 ||
    regex.numbers.test(v) ||
    "این فیلد باید یک عدد و بدون فاصله باشد",
  num: (v) =>
    v == null ||
    v.length <= 0 ||
    regex.number.test(v) | "این فیلد باید یک عدد و بدون فاصله باشد",
  cellphone: (v) =>
    v == null ||
    v.length <= 0 ||
    (regex.cellphone.test(v) && v.length == 11) ||
    "شماره تلفن همراه صحیح نیست",
  phone: (v) =>
    v == null ||
    v.length <= 0 ||
    (regex.phone.test(v) && v?.length == 11) ||
    "شماره تلفن صحیح نیست",
  persian_string: (v) =>
    v == null ||
    v.length <= 0 ||
    regex.persian.test(v) ||
    "نام وارد شده باید فارسی باشد.",
  english_string: (v) =>
    v == null ||
    v.length <= 0 ||
    regex.english.test(v) ||
    "نام وارد شده باید انگلیسی باشد.",
  email: (v) =>
    v == null ||
    v.length <= 0 ||
    regex.email.test(v) ||
    "ایمیل وارد شده صحیح نیست",
  withoutSpace: (v) =>
    v == null ||
    v.length <= 0 ||
    !(v.includes(" ") || v.includes("-") || v.includes("_")) ||
    "لطفا محتوا را بدون فاصله بنویسید.",
  fixedLength: (length) => (v) =>
    v?.length == length || `لطفا ${length} رقم را وارد کنید.`,
  array_of_strings: (v) =>
    v == null ||
    v.length <= 0 ||
    v.every((item) => typeof item === "string") ||
    "وارد کردن این مورد الزامی است",
  non_zero: (v) =>
    v == null ||
    v.length <= 0 ||
    parseInt((v + "").split(",").join("")) != 0 ||
    "مقدار صفر مجاز نیست",

  otp: (value) => {
    if (value.filter((item) => item != "").length != 5)
      return "لطفا otp را به درستی وارد کنید.";

    const isValid = value.every(
      (item) => typeof +item === "number" && !isNaN(+item),
    );

    return isValid || "لطفا عدد otp را وارد نمایید.";
  },

  max_value:
    (max, message = null) =>
    (v) =>
      v == null ||
      parseInt((v + "").split(",").join("")) <= max ||
      message ||
      `حداکثر مبلغ معتبر ${new Intl.NumberFormat().format(max)} تومان است`,
};
