<template>
  <div>
    <elements-box-item-39 :breadcrumbs="breadcrumbs" />
    <section class="gi-compare py-[40px] max-[767px]:py-[30px]">
      <h2 class="hidden">مقایسه</h2>
      <div
        class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div
          v-if="loadingCompare && !compares?.products?.length"
          class="flex w-full gap-3"
        >
          <base-skeleton
            v-for="i in 3"
            :key="i"
            width="100%"
            height="300px"
            class="!rounded-12"
          />
        </div>
        <div
          v-else-if="compares?.products?.length"
          class="flex w-full flex-wrap overflow-hidden"
        >
          <div class="w-full px-[12px]">
            <div class="gi-compare-box flex flex-row overflow-auto">
              <elements-text-box-item-15
                :items="['عکس', 'اسم', ...Object.keys(compares?.data)]"
              />
              <product-compare
                v-for="(item, index) in compares?.products"
                :key="index"
                :items="getValue(item)"
                itemKey="value_title"
                :isLiked="item?.is_liked"
                :variant="item?.default_variant"
                :slug="item?.slug"
                :code="item?.code"
                :modelValue="item"
                :loading="loadingCompare"
                @update:modelValue="(value) => updateProduct(index, value)"
                @remove="compare"
              />
            </div>
          </div>
        </div>
        <base-no-item v-else />
      </div>
    </section>
  </div>
</template>

<script setup>
  import { useCompareApi } from "@/composables/models/compare/api";
  import { useCompareStore } from "@/stores/compare";

  ///// imports /////

  ///// page meta /////

  ///// props/emits /////

  ///// refs /////
  const { createProductsCompare, compares, loadingCompare } = useCompareApi();
  const compareStore = useCompareStore();

  ///// composables/stores /////

  ///// computed /////
  const breadcrumbs = computed(() => {
    const home = {
      title: "خانه",
      to: "/",
    };

    // const breadcrumb = product.value?.breadcrumbs?.map((item) => {
    //   return {
    //     title: item.title,
    //     to: item.url,
    //   };
    // });

    return [home];
  });

  ///// watchers /////

  ///// functions /////
  const compare = () => {
    if (!compareStore?.compareIds.length) {
      compares.value.products = [];

      return;
    }

    const data = new FormData();

    compareStore?.compareIds?.forEach((item, i) => {
      data.append(`products[${i}]`, item);
    });

    createProductsCompare(data);
  };

  const getValue = (item) => {
    const product = [item?.image, item?.name];

    const properties = Object.values(compares.value?.data).map((property) =>
      property?.filter((value) => value?.product_slug === item?.slug),
    );

    return [...product, ...properties];
  };

  const updateProduct = (index, value) => {
    if (compares.value?.products?.length) {
      compares.value.products[index] = value;
    }
  };

  ///// lifecycle /////
  compare();
</script>
