<template>
  <div class="px-4 pt-10 md:px-20 lg:px-[100px] xl:px-[300px]">
    <base-skeleton v-if="loading" height="400px" contentClass="rounded-12" />
    <div v-else>
      <div class="text-14 text-black"> شات بگیر و بفرست! </div>
      <div class="text-14 text-black">
        آگهی بدون عکس فایده نداره، هرچی شات های کمدت خفن تر باشه، سریع تر رزرو
        میشه. نور خوب یادت نره!
      </div>
      <div class="mb-2 flex items-center text-14 text-success">
        <nuxt-icon name="mdi:information-outline" class="ml-1" size="16" />
        قوانین عکس لباس که باید بدونی
      </div>
      <form-container ref="formRef">
        <form-base :model="model" :schema="schema" />
      </form-container>
      <div class="flex flex-wrap items-center justify-end">
        <div class="text-14 sm:ml-2">
          با ثبت آگهی در کمدگردی، شما
          <span class="text-success">شرایط و قوانین</span> آن را پذیرفته اید.
        </div>
        <base-btn
          class="text-white"
          :block="$display.smAndDown"
          :loading="loadingProduct"
          @click="submit"
        >
          {{ btnText }}
        </base-btn>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { useProductApi } from "@/composables/models/product/api";
  import { useCacheApi } from "@/composables/models/cache/api";
  import { useProductSchema } from "@/composables/models/product/schema";

  const vModel = defineModel({
    type: [Object, Array],
    default: () => ({}),
  });

  const props = defineProps({
    btnText: {
      type: String,
      default: "ثبت آگهی",
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
  });

  const route = useRoute();
  const router = useRouter();

  const { createProductCustom, editProduct, loadingProduct } = useProductApi();

  const { destroyCache } = useCacheApi();

  const { model, schema, reset, product, generateData, loading } =
    await useProductSchema(computed(() => props.isEdit));

  const formRef = ref(null);

  const submit = async () => {
    if (!formRef.value.validate()) return showErrorMessage(600);
    const data = generateData();

    const res = props.isEdit
      ? await editProduct(route.params.code, data)
      : await createProductCustom(data);

    if (res.failed) return;

    if (props.isEdit)
      destroyCache(`show-product_${route.params.code}_`, undefined, false);

    reset();
    router.push("/panel/products");
  };

  watch(
    () => product.value,
    (newValue) => {
      vModel.value = newValue;
    },
    { deep: true, immediate: true },
  );
</script>
