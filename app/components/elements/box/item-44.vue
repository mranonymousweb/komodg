<template>
  <base-collapse-card
    :title="title"
    class="gi-sidebar-block mb-[15px] border-b border-gray-200"
    btnClass="!min-h-0 h-fit !p-0"
    titleClass="p-0 px-2 pb-4"
    showIcon
  >
    <div class="px-1">
      <div v-if="isDropdown" class="gi-sidebar-block">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="flex items-center"
        >
          <form-checkbox
            :label="getValue(item, itemLabel)"
            :value="getValue(item, itemId)"
            :modelValue="isSelected(getValue(item, itemId))"
            contentClass="flex items-center gap-2 my-[15px]"
            @update:modelValue="setModel(getValue(item, itemId))"
          />
        </div>
      </div>

      <!-- Color -->
      <div v-if="isColor" class="gi-sidebar-block mt-3">
        <div class="flex flex-wrap gap-3">
          <div
            v-for="(item, index) in items"
            :key="index + 'color'"
            class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border"
            :style="{ backgroundColor: getColorHex(item) }"
            @click="setModel(getValue(item, itemId))"
          >
            <nuxt-icon
              v-if="isSelected(getValue(item, itemId))"
              size="18"
              :class="
                getColorHex(item).toLowerCase() === 'white' ||
                getColorHex(item).toLowerCase() === '#ffffff'
                  ? 'text-black'
                  : 'text-white'
              "
              name="mdi:check"
            />
          </div>
        </div>
      </div>
    </div>
  </base-collapse-card>
</template>

<script setup>
  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    modelValue: { type: [Array, String, Number], default: () => [] },
    title: { type: String, default: "" },
    items: { type: Array, default: () => [] },
    itemLabel: { type: String, default: "" },
    itemId: { type: String, default: "id" },

    isDropdown: { type: Boolean, default: false },
    isColor: { type: Boolean, default: false },

    multiple: { type: Boolean, default: true },
  });

  const getValue = (item, key) => (key ? item?.[key] : item);

  const getColorHex = (item) =>
    getValue(item, "hex") || getValue(item, "name") || "#000";

  const isSelected = (value) => {
    if (props.multiple || Array.isArray(props.modelValue)) {
      return props.modelValue?.includes(value);
    }

    return (
      (toValue(props.modelValue)?.id ?? toValue(props.modelValue)) === value
    );
  };

  const setModel = (value) => {
    if (!value) return;

    let newModel = Array.isArray(props.modelValue)
      ? [...props.modelValue]
      : props.modelValue
        ? [props.modelValue]
        : [];

    if (props.multiple) {
      const index = newModel.indexOf(value);

      if (index > -1) {
        newModel.splice(index, 1);
      } else {
        newModel.push(value);
      }
    } else {
      newModel = props.modelValue == value ? "" : value;
    }

    emit("update:modelValue", newModel);
  };
</script>
