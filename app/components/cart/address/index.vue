<template>
  <base-skeleton
    v-if="loading"
    width="100%"
    height="100px"
    class="mb-5 rounded-16"
  />

  <base-collapse-card
    v-else
    v-model="vModel"
    color="black"
    showIcon
    class="mb-5 rounded-16 border border-light-gray bg-white"
  >
    <template #title>
      <div class="flex items-center pr-3">
        <form-radio
          v-if="hasSelected"
          v-model="vModel"
          :value="item?.id"
          color="light-green"
          @click.stop="vModel = item"
        />
        <span
          class="text-16 font-bold sm:text-16 sm:font-bold"
          :class="[colorText ? 'text-white' : 'text-dark-gray']"
        >
          {{ item.title }}
        </span>
      </div>
    </template>
    <template #editDeleteButtons>
      <base-btn variant="text" @click.stop="editItem">
        <nuxt-icon size="20" name="mdi:pencil" />
      </base-btn>
      <base-btn variant="text" @click.stop="deleteItem">
        <nuxt-icon size="20" name="mdi:delete" />
      </base-btn>
    </template>

    <form-container ref="formRef" class="w-full px-10">
      <form-base :model="model" :schema="schema" :row="{ noGutters: false }" />
      <div v-if="showRegisterChanges" class="flex justify-end">
        <base-btn
          :loading="loadingAddress"
          elevation="0"
          class="mb-4 rounded-12 bg-primary"
          @click.stop="registerChanges"
        >
          <span class="text-white">ثبت تغییرات</span>
        </base-btn>
      </div>
    </form-container>
  </base-collapse-card>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useAddressApi } from "@/composables/models/address/api";

  // Props
  const vModel = defineModel({
    type: String,
    required: true,
  });

  const emit = defineEmits(["deleteItem"]);

  const props = defineProps({
    item: {
      type: Object,
      default: null,
    },
    loading: {
      type: Boolean,
      default: false,
    },

    counties: {
      type: [Object, Array],
      default: () => {},
    },

    hasSelected: {
      type: Boolean,
      default: true,
    },
  });

  const formRef = ref(null);

  const showRegisterChanges = ref(false);
  const colorText = ref(false);
  const { updateAddress, loadingAddress } = useAddressApi();

  // Schema definition
  /* eslint-disable */
  const { model, schema } = useGlobalSchema({
    title: {
      type: "form-text-field",
      label: "عنوان",
      placeholder: "برای مثال: منزل، محل کار و ...",
      rules: [rules.required],
      rounded: "12px",
      backgroundColor: "white",
      required: true,
      col: { cols: 12, sm: 6 },
      initValue: [props.item?.title],
      disabled: true,
    },
    phone: {
      type: "form-text-field",
      label: "شماره همراه",
      col: { cols: 12, sm: 6 },
      required: true,

      backgroundColor: "white",
      disabled: true,
      rules: [rules.required, rules.cellphone],
    },
    postal_code: {
      type: "form-text-field",
      label: "کد پستی",
      disabled: true,
      required: true,

      rules: [rules.numeric, rules.required, rules.max(10, "کدپستی مجاز نیست")],
      col: { cols: 12, sm: 6 },
    },

    county_id: {
      type: "form-auto-complete",
      label: "شهر",
      rules: [rules.required],
      disabled: true,
      itemText: "name",
      required: true,

      itemValue: "id",
      class: "text-dark-gry",
      noFetch: true,
      backgroundColor: "white",
      items: [],
      loading: false,
      col: { cols: 12, sm: 6 },
    },
    address: {
      type: "form-text-field",
      label: "آدرس",
      required: true,

      rules: [rules.required],
      col: { cols: 12 },

      disabled: true,
      noResize: true,
    },
  });

  // Add this watch effect after schema definition
  watchEffect(() => {
    if (props.item) {
      getPrepare(props.item, model);
      console.log("props.item", props.item.county?.id);

      model.county_id = props.item.county?.id || null;
      console.log("model.county_id", model.county_id);
    }
  });

  const registerChanges = async () => {
    const data = postPrepare(model);

    await updateAddress(data, props.item?.id);
    editItem();
  };

  // Add watch section

  // const selectAddress = (id) => {
  //   vModel.value = id;
  // };

  const editItem = () => {
    showRegisterChanges.value = !showRegisterChanges.value;

    for (const key in schema) {
      schema[key].disabled = !showRegisterChanges.value;
    }
  };

  const deleteItem = () => {
    emit("deleteItem", props.item?.id);
  };

  const initializeCounties = async () => {
    schema.county_id.loading = true;
    schema.county_id.items = props.counties;
    schema.county_id.loading = false;
  };

  initializeCounties();
</script>

<style lang="scss" scoped></style>
