import { computed, ref } from "vue";

/**
 * @param {Array|Ref<Array>} data
 *
 * @returns {{ items: ComputedRef<Array>, searched: Ref<string> }}
 */

export const useSearch = (data, key) => {
  const searched = ref("");

  const items = computed(() => {
    const toValueKey = toValue(key);
    const term = searched.value.trim().toLowerCase();

    if (!term?.length) return toValue(data);

    return toValue(data)?.filter((item) =>
      String(toValueKey ? item[toValueKey] : item)
        .toLowerCase()
        .includes(term),
    );
  });

  return { items, searched };
};
