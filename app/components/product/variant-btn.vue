<template>
  <form-container ref="variantFormRef" class="md:flex md:gap-20">
    <div
      v-for="(opt, index) in optionChoices"
      :key="index"
      class="gi-pro-variation-inner gi-pro-variation-size mb-[2px] flex flex-col text-[16px] font-semibold text-[#4b5966]"
    >
      <form-input :rules="[rules.required]" :modelValue="selected?.[opt.slug]">
        <span
          class="font-Poppins mb-[10px] block text-[15px] font-medium uppercase leading-[1.1] tracking-[0.04rem] text-[#202020]"
        >
          {{ opt.name }}
        </span>
        <div class="gi-pro-variation-content">
          <ul class="flex flex-wrap gap-2">
            <li v-for="v in opt.values" :key="v.value">
              <base-btn
                fit
                variant="text"
                :disabled="v.disabled"
                :class="
                  selected[opt.slug] === v.value && 'bg-primary text-white'
                "
                class="flex h-[22px] cursor-pointer items-center justify-center rounded-[5px] border-2 border-[1px] border-solid border-[#eee] border-primary px-[10px] py-[5px] text-[12px] font-normal leading-[22px] !text-dark-gray transition-all duration-[0.3s] ease-in-out hover:!bg-primary"
                @click="switchSelection(opt.slug, v.value)"
              >
                <span> {{ v.value }} </span>
              </base-btn>
            </li>
          </ul>
        </div>
      </form-input>
    </div>
  </form-container>
</template>

<script setup>
  import { useVariantApi } from "@/composables/models/variant/api";

  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const variantFormRef = defineModel("variantFormRef", {
    type: Object,
    default: null,
  });

  ///// props/emits /////
  const emit = defineEmits(["select"]);

  const props = defineProps({
    /**
     *
     */

    options: {
      type: [Array, Object],
      default: () => {},
    },
    variants: {
      type: [Array, Object],
      default: () => {},
    },
    defaultVariant: {
      type: [Array, Object],
      default: () => {},
    },
  });

  ///// refs /////
  const selected = ref({});
  const { isValueAvailable, toggleSelection } = useVariantApi();

  ///// composables/stores /////

  ///// computed /////
  const selectedVariant = computed(() => {
    const sel = selected.value;
    // اگر همه‌ی گزینه‌ها انتخاب نشده‌اند، null برگردان

    if (!props.options?.every((opt) => sel[opt.slug])) {
      return props.defaultVariant;
    }

    // پیدا کردن ویرینتی که attrs دقیقاً با sel برابر باشد
    return (
      props.variants.find((v) =>
        props.options?.every((opt) => v.attributes[opt.slug] === sel[opt.slug]),
      ) || props.defaultVariant
    );
  });

  ///// functions /////

  // تولید آرایه‌ی گزینه‌ها با وضعیت فعال/غیرفعال
  const optionChoices = computed(() => {
    return props.options?.map((opt) => ({
      name: opt.name,
      slug: opt.slug,
      values: opt.values.map((val) => ({
        value: val,
        disabled: !isValueAvailable(opt.slug, val, selected, props.variants),
      })),
    }));
  });

  const switchSelection = (a, b) => {
    toggleSelection(a, b, selected, props.options, props.variants);
  };

  ///// watchers /////

  watch(
    () => selectedVariant.value,
    () => {
      emit("select", {
        ...selectedVariant.value,
        variant_id: selectedVariant.value?.id,
      });
    },
    { deep: true },
  );

  ///// lifecycle /////
</script>
