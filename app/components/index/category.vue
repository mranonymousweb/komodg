<template>
  <section
    class="gi-category body-bg wow fadeInUp py-[40px] max-[767px]:py-[30px]"
    data-wow-duration="2s"
  >
    <div
      class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
    >
      <base-swiper
        :sizes="sizes"
        :items="categories"
        :spaceBetween="16"
        :autoPlayDelay="5000"
        class="!overflow-visible"
      >
        <template #default="{ item, index }">
          <elements-image-box-item-31
            :title="item?.title"
            :src="item?.icon"
            :url="item?.url"
            :items="item?.children"
            data-aos="zoom-in"
            data-aos-duration="500"
            :data-aos-delay="100 * index"
          />
        </template>
      </base-swiper>
    </div>
  </section>
</template>

<script setup>
  defineProps({
    categories: {
      type: Array,
      default: () => [],
    },
    sizes: {
      type: Array,
      default: () => [],
    },
  });
</script>
