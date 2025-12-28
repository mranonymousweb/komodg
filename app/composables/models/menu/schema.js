import { useGlobalSchema } from "@/composables/models/globalSchema";

export const useMenuSchema = () => {
  const { model, schema } = useGlobalSchema({
    title: {
      type: "form-text-field",
      label: "عنوان",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 4 },
    },
    url: {
      type: "form-text-field",
      label: "آدرس",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 4 },
    },
    order_id: {
      type: "form-text-field",
      label: "ترتیب",

      noFetch: true,
      col: { cols: 12, md: 4 },
    },
    icon: {
      type: "form-file-pond",
      label: "ایکون",
      col: { cols: 12, md: 4 },
    },
    category_id: {
      type: "form-auto-complete",
      label: "دسته بندی",

      itemText: "title",
      itemValue: "id",
      // noFetch: true,
      items: [],
      loading: true,
      col: { cols: 12, md: 4 },
    },
    parent_id: {
      type: "form-auto-complete",
      label: "ای دی پدر",
      loading: true,
      items: [],
      itemText: "title",
      itemValue: "id",
      col: { cols: 12, md: 4 },
    },
  });

  return { model, schema };
};
