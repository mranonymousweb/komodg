// const { infiniteItems, loadMore, refresh } = useInfiniteList(services.review.get);
export function useInfiniteList(
  service,
  { initItems = [], nestedKey = "", initPage, key = "id" },
) {
  const rnd = `${Math.ceil(Math.random() * 100)}`;

  const items = useState(`infinite-items-${rnd}`, () =>
    initItems.length ? { 1: initItems } : {},
  );

  const pageNumbers = computed(() =>
    Object.keys(items.value).map((k) => Number(k)),
  );

  const page = useState(
    `infinite-page-${rnd}`,
    () => initPage ?? (initItems.length ? 2 : 1),
  );

  const lastPage = useState(`infinite-last-page-${rnd}`, () => page.value);

  const loading = ref(false);
  const error = ref(null);

  const lastResponse = ref({});

  const infiniteItems = computed(() => {
    return Object.values(items.value).flat();
  });

  const hasMore = computed(() => page.value <= lastPage.value);

  const loadMore = async (action, ...params) => {
    if (loading.value || !hasMore.value) return;

    loading.value = true;
    error.value = null;

    try {
      if (params.length === 0) params.push({});

      if (action == "next") {
        const maxPage = Math.max(...pageNumbers.value);
        page.value = maxPage + 1;
      } else if (action == "previous") {
        const minPage = Math.min(...pageNumbers.value);
        page.value = minPage - 1;
      }

      params[0] = { page: page.value, ...params[0] };

      const response = await service(...params);

      lastResponse.value = response.data;

      const data = getNestedProperty(response.data, nestedKey);

      items.value[page.value] = [
        ...(items.value[page.value] || []),
        ...(data?.data?.filter(
          (newItem) =>
            infiniteItems.value.findIndex((item) => item[key] == newItem[key]) <
            0,
        ) || []),
      ];

      lastPage.value = data.meta?.last_page || data.last_page;

      console.log("data", items.value, infiniteItems.value, data.data);

      return response;
    } catch (err) {
      console.log("error", err);
      error.value = err;
      showErrorMessage(err);

      return err;
    } finally {
      loading.value = false;
    }
  };

  const loadNext = (params) => {
    loadMore("next", params);
  };

  const loadPrevious = (params) => {
    if (page.value == 1) return;
    loadMore("previous", params);
  };

  const refresh = async (currentPage = 1, ...params) => {
    page.value = currentPage;
    error.value = null;
    items.value = initItems.length ? { 1: initItems } : {};

    const response = await loadMore(undefined, ...params);

    return response;
  };

  const addItem = (item, page = 1, type = "pre") => {
    items.value[page] =
      type == "pre"
        ? [item, ...(items.value[page] || [])]
        : [...(items.value[page] || []), item];
  };

  const getItemPage = (rawPerPage = 100, rawIndex) => {
    const perPage = Number(rawPerPage);
    const minPage = Math.min(...pageNumbers.value);
    const index = (minPage - 1) * perPage + Number(rawIndex);

    return Math.floor(index / perPage) + 1;
  };

  return {
    infiniteItems,
    page,
    lastPage,
    loading,
    error,
    lastResponse,
    loadMore,
    refresh,
    addItem,
    loadNext,
    loadPrevious,
    getItemPage,
  };
}
