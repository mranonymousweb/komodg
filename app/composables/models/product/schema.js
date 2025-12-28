import { useGlobalSchema } from "../globalSchema";
import { usePageApi } from "@/composables/models/page/api";
import { useProductApi } from "@/composables/models/product/api";
import { rules } from "@/utils/form-rules";
import { useAttributeCategoryApi } from "../attributeCategory/api";

export async function useProductSchema(isEdit = false) {
  isEdit = toValue(isEdit);

  const { getProductPage, page, loadingPage } = usePageApi();

  const { showProduct, product, loadingProduct } = useProductApi();

  const { getAllAttributeCategories } = useAttributeCategoryApi();

  const route = useRoute();

  const currentCategory = ref(null);

  const connectType = Object.freeze({
    PHONE: 1,
    CHAT: 2,
  });

  const modelKeys = [
    "name",
    "desc",
    "gallery",
    "price",
    "daily_rent_price",
    "weekly_rent_price",
    "deposit_price",
    "guarantee_price",
    "county_id",
    "is_buyable",
    "is_reservable",
    "district",
  ];

  const promises = [getProductPage()];
  if (isEdit) promises.push(showProduct(route.params.code));
  await Promise.all(promises);

  const { model, schema, reset } = useGlobalSchema({
    gallery: {
      type: "form-select-file",
      label: "افزودن عکس‌ (از ۴ تا ۱۰ فایل، حداکثر حجم هرکدام 5 مگابایت)",
      rules: [
        rules.array_required,
        rules.min(4, "حداقل ۴ فایل باید انتخاب شود."),
        rules.max(10, "حداکثر ۱۰ فایل باید انتخاب شود."),
      ],
      required: true,
      accept: ["image/*"],
      maxFiles: 10,
      maxSize: 5,
      initValue: isEdit ? product.value?.gallery : [],
      col: { cols: 12 },
    },
    category_id: {
      type: "form-auto-tree",
      label: "کمدک ها",
      variant: "outlined",
      rules: [rules.required],
      required: true,
      items: page.value?.categories,
      itemValue: "id",
      itemText: "title",
      searchable: true,
      col: { cols: 12 },
    },
    tt1: {
      type: "form-text",
      label: "نوع آگهیتو انتخاب کن",
      col: { cols: 12 },
    },
    is_buyable: {
      type: "form-checkbox",
      label: "محصول فروشی؟",
      initValue: isEdit ? product.value?.is_buyable : false,
      class: "mb-2",
      col: { cols: 6 },
    },
    is_reservable: {
      type: "form-checkbox",
      label: "محصول قابل رزرو؟",
      initValue: isEdit ? product.value?.is_reservable : false,
      class: "mb-2",
      col: { cols: 6 },
    },
    name: {
      type: "form-text-field",
      label: "تیتر خفن بزن!",
      rules: [rules.required, rules.max(255, "حداکثر 255 کاراکتر وارد کنید.")],
      variant: "outlined",
      required: true,
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.name : "",
    },
    desc: {
      type: "form-text-area",
      label: "جزئیاتشو طوری بنویس که همه رو مجذوبش کنی",
      rules: [rules.required],
      required: true,
      variant: "outlined",
      height: "100px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.desc : "",
    },
    website_link: {
      type: "form-text-field",
      label: "لینک سایت یا شبکه اجتماعی (پرداخت جدا)",
      rules: [rules.max(255, "حداکثر 255 کاراکتر وارد کنید.")],
      variant: "outlined",
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.name : "",
    },

    price: {
      type: "form-text-price-field",
      label: "قیمت واقعی محصول",
      rules: [rules.required_price, rules.numeric],
      required: true,
      variant: "outlined",
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.default_variant?.price : "",
    },
    daily_rent_price: {
      type: "form-text-price-field",
      label: "قیمت کرایه روزانه",
      variant: "outlined",
      height: "48px",
      col: { cols: 12 },
      rules: [rules.required_price, rules.numeric],
      required: true,
      initValue: isEdit ? product.value?.default_variant?.daily_rent_price : "",
    },
    weekly_rent_price: {
      type: "form-text-price-field",
      label: "قیمت کرایه هفتگی",
      variant: "outlined",
      rules: [rules.numeric],
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit
        ? product.value?.default_variant?.weekly_rent_price
        : "",
    },
    penalty_price: {
      type: "form-text-price-field",
      label: "جریمه دیرکرد",
      variant: "outlined",
      rules: [rules.numeric],
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.default_variant?.penalty_price : "",
    },
    guarantee: {
      type: "form-text-field",
      label: "ودیعه/ضمانت",
      variant: "outlined",
      height: "48px",
      placeholder: "مثلا ودیعه میتونه نقدی باشه یا کارت شناسایی معتبر",
      col: { cols: 12 },
      rules: [rules.numeric],
      initValue: isEdit ? product.value?.guarantee : "",
    },
    // deposit_price: {
    //   type: "form-text-price-field",
    //   label: "قیمت ودیعه",
    //   variant: "outlined",
    //   height: "48px",
    //   rules: [rules.required_price, rules.numeric],
    //   required: true,
    //   col: { cols: 12 },
    //   initValue: isEdit ? product.value?.default_variant?.deposit_price : "0",
    // },

    // guarantee_price: {
    //   type: "form-text-price-field",
    //   label: "قیمت ضمانت",
    //   variant: "outlined",
    //   height: "48px",
    //   col: { cols: 12 },
    //   rules: [rules.numeric],
    //   initValue: isEdit ? product.value?.default_variant?.guarantee_price : "",
    // },
    extra_desc: {
      type: "form-text-field",
      label: "سایر توضیحات",
      rules: [rules.max(255, "حداکثر 255 کاراکتر وارد کنید.")],
      placeholder: "مثلا نوع فیت/جذب/آزاد/معمولی یا قابلیت تنظیم",
      variant: "outlined",
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.name : "",
    },
    connect_type: {
      type: "form-auto-complete",
      label: "راه تماس",
      rules: [rules.required],
      required: true,
      variant: "outlined",
      items: [
        { id: connectType.PHONE, text: "نمایش شماره تماس + چت" },
        { id: connectType.CHAT, text: "فقط چت" },
      ],
      itemValue: "id",
      col: { cols: 12 },
    },
    county_id: {
      type: "form-auto-complete",
      label: "شهر",
      variant: "outlined",
      rules: [rules.required],
      required: true,
      items: computed(() => page.value?.counties),
      itemValue: "id",
      itemText: "name",
      searchable: true,
      col: { cols: 12 },
      initValue: isEdit ? product.value?.county?.id : "",
    },
    district: {
      type: "form-text-field",
      label: "محله",
      rules: [rules.max(255, "حداکثر 255 کاراکتر وارد کنید.")],
      variant: "outlined",
      height: "48px",
      col: { cols: 12 },
      initValue: isEdit ? product.value?.district : "",
    },
    text: {
      type: "form-text",
      label: "ویژگی های این دسته بندی",
      labelClass: "divider divider-primary",
      hidden: true,
      col: { cols: 12 },
    },
  });

  const fetchAttributeCategories = async (categoryId) => {
    const response = await getAllAttributeCategories({
      conditions: {
        category_id: categoryId,
      },
      with: ["attribute.values"],
    });

    return response.data;
  };

  const addAttributeFields = (attributes, initValues = {}) => {
    if (!attributes.length)
      return (schema.text = {
        ...schema.text,
        hidden: true,
      });

    schema.text = {
      ...schema.text,
      hidden: false,
    };

    attributes.forEach((attrCat) => {
      const attr = attrCat.attribute;
      const key = `attribute_${attr.id}`;

      if (attrCat.can_writeable)
        schema[key] = {
          type: "form-text-field",
          label: attr.name,
          rules: [rules.required],
          required: true,
          variant: "outlined",
          height: "48px",
          col: { cols: 12 },
        };
      else
        schema[key] = {
          type: "form-auto-complete",
          label: attr.name,
          rules: [rules.required],
          required: true,
          variant: "outlined",
          items: attr.values,
          itemValue: "id",
          itemText: "title",
          col: { cols: 12 },
        };

      model[key] = initValues[attr.id] || "";
    });
  };

  if (isEdit) {
    product.value?.categories?.forEach?.((category) => {
      model[`category_${category?.parent?.slug}`] = category?.id;
    });

    const leafCategory = product.value?.categories?.at(-1);

    if (leafCategory) {
      model.category_id = leafCategory.id;

      const attributes = await fetchAttributeCategories(leafCategory.id);

      const initValues = {};

      product.value?.default_variant?.attribute_variants?.forEach((attrVar) => {
        initValues[attrVar.attribute.id] = attrVar.attribute_value?.id;
      });

      addAttributeFields(attributes, initValues);
      currentCategory.value = leafCategory.id;
    }

    model.connect_type = product.value?.chat_only
      ? connectType.CHAT
      : connectType.PHONE;
  }

  const generateData = () => {
    const categories = Object.entries(model)
      .filter(([key]) => key.startsWith("category"))
      .map(([, value]) => value);

    const attributes = Object.entries(model)
      .filter(([key]) => key.startsWith("attribute"))
      .map(([key, value]) => {
        const [, id] = key.split("_");

        if (schema[key].type === "form-auto-complete")
          return {
            attribute_id: id,
            value_id: value,
          };
        else return { attribute_id: id, value };
      });

    let data = {
      chat_only: model.connect_type == connectType.CHAT,
      values: attributes,
      categories,
    };

    modelKeys.forEach((key) => {
      data[key] = model[key];
    });

    return data;
  };

  watch(
    () => model.category_id,
    async (newVal) => {
      if (newVal === currentCategory.value) return;

      if (currentCategory.value) {
        Object.keys(schema).forEach((key) => {
          if (key.startsWith("attribute_")) {
            delete schema[key];
            delete model[key];
          }
        });
      }

      currentCategory.value = null;

      if (!newVal) return;

      currentCategory.value = newVal;
      const attributes = await fetchAttributeCategories(newVal);
      addAttributeFields(attributes);
    },
  );

  return {
    model,
    schema,
    reset,
    generateData,
    page,
    product,
    loading: loadingPage.value && loadingProduct.value,
  };
}
