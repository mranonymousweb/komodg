import { useGlobalApi } from "@/composables/models/globalApi";

const model = "variant";

/**
 * @typedef {Object} variantApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingVariant - Indicates if variant is loading
 * @property {Ref<Object>}    variant - variant data
 * @property {Ref<Array>}     variants - variant list
 * @property {Ref<number>}    variantsPage - current page for variant list (if it's noPaginated)
 * @property {Ref<number>}    variantsPagesLength - variant list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getVariant - get a single variant
 * @property {function}       getVariants - get a list of variants
 * @property {function}       getUserVariants - get a list variants which are created by current user
 * @property {function}       getAllVariants - get a noPaginated list of variants
 * @property {function}       createVariant - create a variant
 * @property {function}       updateVariant - update a variant
 * @property {function}       destroyVariant - delete a variant
 * @property {function}       toggleSelection
 * @property {function}       isValueAvailable
 */

/**
 * @returns {variantApi} - An object with properties and functions based on the model
 */

export const useVariantApi = () => {
  const modelApi = useGlobalApi(model);

  function isValueAvailable(optionName, value, selectedRef, variants) {
    const sel = { ...selectedRef?.value, [optionName]: value };

    return variants?.some(
      (v) =>
        Object.entries(sel).every(([k, vv]) => !vv || v.attributes[k] === vv) &&
        v.quantity > 0,
    );
  }

  function autoSelectSingles(selectedRef, options, variants) {
    options?.forEach((opt) => {
      const slug = opt.slug;

      if (!selectedRef.value[slug]) {
        const possibles = opt.values.filter((val) =>
          isValueAvailable(slug, val, selectedRef, variants),
        );

        if (possibles.length === 1) {
          selectedRef.value[slug] = possibles[0];
        }
      }
    });
  }

  function toggleSelection(optionName, value, selectedRef, options, variants) {
    if (selectedRef.value?.[optionName] === value) {
      delete selectedRef.value[optionName];
    } else {
      selectedRef.value[optionName] = value;
      autoSelectSingles(selectedRef, options, variants);
    }
  }

  return {
    ...modelApi,
    toggleSelection,
    isValueAvailable,
  };
};
