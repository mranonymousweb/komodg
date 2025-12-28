<template>
  <div class="gi-shop-sidebar sticky top-[4px] px-[12px] md:!pr-0">
    <div id="shop_sidebar">
      <div class="gi-sidebar-wrap rounded-[5px] border border-[#eee] p-[15px]">
        <!-- <elements-box-item-44
          v-for="(category, index) in filters?.categories"
          :key="index + 'cat'"
          v-model="vModel.categories[index]"
          :items="category.children"
          :title="category.title"
          isDropdown
          itemLabel="title"
          itemId="id"
          :multiple="false"
        /> -->
        <elements-box-item-44
          v-for="att in filters?.attributes"
          :key="`att-${att.id}`"
          :items="att.values"
          :title="att.name"
          :isDropdown="att.name !== 'رنگ'"
          :isColor="att.name === 'رنگ'"
          :itemLabel="att.name === 'رنگ' ? 'hex' : 'title'"
          itemId="id"
          :multiple="false"
          :modelValue="selectedValue(att)"
          @update:modelValue="(valueId) => updateAttribute(att.id, valueId)"
        />

        <base-collapse-card
          title="قیمت"
          class="gi-sidebar-block mb-[15px] border-b border-gray-200"
          btnClass="!min-h-0 h-fit !p-0"
          titleClass="p-0 px-2 pb-4"
          showIcon
        >
          <product-filters-price v-model="priceRange" />
        </base-collapse-card>
        <base-collapse-card
          title="شهر"
          class="gi-sidebar-block mb-[15px] border-b border-gray-200"
          btnClass="!min-h-0 h-fit  !p-0"
          titleClass="p-0 px-2 pb-4"
          expandedClass="h-[400px]"
          showIcon
        >
          <form-base :model="model" :schema="schema" class="!p-0" />
        </base-collapse-card>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";

  const vModel = defineModel({
    type: Object,
    default: () => ({}),
  });

  const priceRange = defineModel("priceRange", {
    type: Object,
    default: () => ({
      min_price: 0,
      max_price: 0,
    }),
  });

  const props = defineProps({
    filters: {
      type: Object,
      default: () => ({
        categories: [],
        attributes: [],
      }),
    },
  });

  const { model, schema } = useGlobalSchema({
    county_id: {
      type: "form-auto-complete",
      rules: [rules.required],
      itemText: "name",
      itemValue: "id",
      class: "text-dark-gry !p-0 !m-0",
      placeholder: "شهر مورد نظر خود را وارد کنید",
      noFetch: true,
      searchable: true,
      backgroundColor: "white",
      variant: "outlined",
      items: computed(() => props.filters.counties),
      loading: false,
      col: { cols: 12 },
    },
  });

  watch(
    () => model.county_id,
    () => {
      vModel.value = {
        ...vModel.value,
        county_id: model.county_id,
      };
    },
    { deep: true },
  );

  watch(
    () => priceRange,
    () => {
      vModel.value = {
        ...vModel.value,

        max_price: priceRange.value.max_price,
        min_price: priceRange.value.min_price,
      };
    },
    { deep: true },
  );

  const selectedValue = (attribute) => {
    const att = vModel.value.attributes?.find(
      (a) => a.attribute_id === attribute.id,
    );

    if (!att) return null;

    if (Array.isArray(att.attribute_value_id)) {
      return att.attribute_value_id.length ? att.attribute_value_id[0] : null;
    }

    return att.attribute_value_id ?? null;
  };

  const updateAttribute = (attributeId, value) => {
    const newAttributes = [...toRaw(vModel.value.attributes || [])];

    const index = newAttributes.findIndex(
      (a) => a.attribute_id === attributeId,
    );

    const valueId = typeof value === "object" ? value.id : value;

    const isEmpty = valueId === "" || valueId === null || valueId === undefined;

    if (index > -1) {
      if (isEmpty || newAttributes[index].attribute_value_id === valueId) {
        newAttributes.splice(index, 1);
      } else {
        newAttributes[index].attribute_value_id = valueId;
      }
    } else {
      if (!isEmpty) {
        newAttributes.push({
          attribute_id: attributeId,
          attribute_value_id: valueId,
        });
      }
    }

    vModel.value = {
      ...vModel.value,
      attributes: newAttributes,
    };
  };
</script>
