/* eslint-disable no-unused-vars */
import { useGlobalSchema } from "@/composables/models/globalSchema";
import { rules } from "@/utils/form-rules";
import Constants from "@/constants/global-constants";

export const usePageSchema = (isEdit = false) => {
  const { model, schema, _getItems } = useGlobalSchema({
    // use 'initValue' inside each schema if you want to initialize a model with different values
    // use 'noFetch' inside each schema if you want to skip auto requests from _id contain fields (like category_id)
    name: {
      type: "form-text-field",
      label: "عنوان",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 6 },
    },

    slug: {
      type: "form-text-field",
      label: "اسلاگ",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 6 },
    },

    meta_title: {
      type: "form-text-field",
      label: "عنوان متا",
      rules: [rules.required],
      required: true,
      col: { cols: 12, md: 6 },
    },

    meta_desc: {
      type: "form-text-area",
      label: "توضیح متا",
      rules: [rules.required],
      required: true,
      noResize: true,
      col: { cols: 12, md: 6 },
    },

    desc: {
      type: "form-tiny-mce",
      label: "محتوای صفحه",
      rules: [rules.required],
      required: true,
      col: { cols: 12 },
    },
  });

  const generateData = () => {
    const data = postPrepare(model);

    // make changes to the data here before passing to edit function

    return data;
  };

  onBeforeMount(() => {
    /**
     * write _getItems(<KEY>, <SERVICE>) for "parent_id" & "model_id"
     * !! for other properties, it runs automatically !!
     */
  });

  return { model, schema, generateData };
};
