<template>
  <div>
    <div
      v-if="$display.mdAndUp"
      class="sticky-tabs z-20 flex space-x-2 rounded-lg"
    >
      <div v-for="(item, index) in tabItems" :key="index">
        <p
          v-if="item?.if ? item?.if() : true"
          class="ml-6 cursor-pointer py-2 text-16 font-normal text-dark-gray"
          :class="[
            activeTab === item?.queryParam
              ? 'border-b border-dark-gray font-bold'
              : '',
          ]"
          @click="scrollToSection(item.queryParam)"
        >
          {{ item.label }}
        </p>
      </div>
    </div>
    <div v-if="$display.mdAndUp" class="h-[1px] w-full bg-dark-gray" />
    <h3 v-if="$display.mdAndDown" class="mb-1 mt-4 text-16 font-bold">
      مشخصات فنی
    </h3>
    <template v-if="loading">
      <base-skeleton
        v-for="(value, i) in 5"
        :key="i"
        class="my-2 divide-y divide-dotted divide-dark-gray"
        height="50px"
        width="100%"
      />
    </template>
    <template v-else-if="specifications">
      <div v-for="(value, i) in specifications" :key="i" id="specs">
        <product-specifications
          :item="value"
          classValue="w-2/3 text-16 font-normal text-dark-gray"
          className=" w-1/3 text-16 font-bold text-dark-gray"
          classContainer="md:py-6 py-3 flex justify-center items-center "
          :isDivide="i != specifications.length - 1"
        />
      </div>
    </template>

    <div v-if="product?.excerpt" id="excerpt" class="lg:py-16">
      <h3 class="mb-4 mt-4 text-16 font-bold md:mb-10"> نقد و بررسی </h3>
      <product-excerpt :excerpt="product?.excerpt" />
    </div>

    <div id="comment" class="lg:pt-16">
      <!-- <product-review :product="product" /> -->
    </div>
  </div>
</template>

<script setup>
  import { scrollToElementById } from "@/utils/scroll";
  import { ref } from "vue";

  const props = defineProps({
    product: {
      type: Object,
      default: () => {},
    },

    specifications: {
      type: Array,
      default: () => [],
    },

    loading: {
      type: Boolean,
      default: false,
    },
  });

  const activeTab = ref("specs");

  const tabItems = ref([
    {
      label: "مشخصات فنی ",
      content: "محتوای تب مشخصات",
      queryParam: "specs",
      if: () => !!props.product?.grouped_specifications,
    },
    {
      label: "نقد و بررسی",
      content: "محتوای نقد و بررسی",
      queryParam: "excerpt",
      if: () => !!props.product?.excerpt,
    },
    {
      label: "دیدگاه ها",
      content: "محتوای تب دیدگاه ها",
      queryParam: "comment",
    },
  ]);

  const scrollToSection = (id) => {
    activeTab.value = id;
    scrollToElementById(id);
  };
</script>
