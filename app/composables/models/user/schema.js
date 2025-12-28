/* eslint-disable no-unused-vars */
import { useGlobalSchema } from "@/composables/models/globalSchema";
import { rules } from "@/utils/form-rules";

export const useUserSchema = (isEdit = false) => {
  const headers = [
    {
      title: "نام",
      value: "full_name",
      // hasSearch: true,
    },
    {
      title: "شماره",
      value: "cellphone",
    },
    { title: " مدل ", value: "model_type" },
  ];

  const { model, schema, _getItems } = useGlobalSchema({
    // use 'initValue' inside each schema if you want to initialize a model with different values
    // use 'noFetch' inside each schema if you want to skip auto requests from _id contain fields (like category_id)
    avatar: {
      type: "form-avatar-picker",
      label: "آواتار",
      align: "center",
      col: { cols: 12 },
    },
    first_name: {
      type: "form-text-field",
      label: "نام",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 4 },
    },
    last_name: {
      type: "form-text-field",
      label: "نام خانوادگی",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 4 },
    },
    email: {
      type: "form-text-field",
      label: "ایمیل",
      rules: [rules.required, rules.email],
      required: true,
      col: { cols: 12, md: 4 },
    },
    role: {
      type: "form-auto-complete",
      label: "نقش کاربر",
      rules: [rules.required],
      required: true,
      items: ["user", "admin"],
      col: { cols: 12, md: 4 },
    },
    cellphone: {
      type: "form-text-field",
      label: "شماره همراه",
      rules: [rules.required, rules.cellphone],
      required: true,
      col: { cols: 12, md: 4 },
    },
    rate: {
      type: "form-text-field",
      label: "امتیاز",

      col: { cols: 12, md: 4 },
    },
    password: {
      type: "form-text-field",
      label: "رمز",
      rules: isEdit ? [] : [rules.required],
      required: true,
      col: { cols: 12, md: 4 },
    },
  });

  return { model, schema, headers };
};
