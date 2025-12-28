<template>
  <section v-if="categories.length">
    <base-swiper
      :sizes="{
        xxs: '2',
        xs: '3',
        sm: '3',
        md: '5',
        lg: '5',
        xl: '7',
        '2xl': '8',
      }"
      :spaceBetween="$display.smAndDown ? 16 : 20"
      :items="categories"
      :hasPagination="true"
      class="gi-category overflow-visible !pb-6"
    >
      <template #default="{ item, index }">
        <div class="gi-category-block flex flex-1">
          <nuxt-link :to="`${item.url || ''}`" class="flex w-full flex-1">
            <!-- :class="`!bg-${colors[index % colors.length]}`" -->

            <div
              :class="`gi-cat-box relative flex h-full w-full flex-1 rounded-8 p-[15px] transition-all duration-[0.3s] ease-in-out bg-${colors[index % colors.length]}`"
            >
              <div
                class="gi-cat-icon relative z-[5] flex h-full !flex-1 flex-col items-center justify-center rounded-[5px] bg-[#fff] p-[15px]"
              >
                <!-- <span
                class="gi-lbl px-[5px] absolute top-[0] right-[0] bg-primary text-white text-[12px] font-semibold rounded-bl-[5px] rounded-tr-[5px]"
              >
                30%
              </span> -->
                <base-img
                  :src="item?.icon"
                  width="40px"
                  height="40px"
                  :aspect-ratio="40 / 40"
                  class="my-[10px] text-[40px] leading-[0] text-[#5caf90] transition-all duration-[0.3s] ease-in-out"
                />
                <div class="gi-cat-content text-center">
                  <h4
                    class="gi-cat-title font-manrope m-[0] text-[15px] font-semibold capitalize leading-[22px] text-[#4b5966]"
                  >
                    {{ item?.title }}
                  </h4>
                  <!-- <p class="items m-[0] text-[13px] leading-[28px] text-[#777]">
                    {{ item?.count }} مورد
                  </p> -->
                </div>
              </div>
            </div>
          </nuxt-link>
        </div>
      </template>
    </base-swiper>
  </section>
</template>

<script setup>
  defineProps({
    categories: {
      type: Array,
      default: () => [],
    },
  });

  const colors = [
    "light-red",
    "light-green",
    "light-blue",
    "light-yellow",
    "light-pink",
    "light-orange",
  ];
</script>

<style scoped lang="scss">
  .card-box {
    -webkit-transition: all 0.3s ease-in-out;
    transition: all 0.3s ease-in-out;
    content: "";
    width: 100%;
    height: 100%;
    background-image: -webkit-gradient(
      linear,
      left bottom,
      left top,
      from(#fff),
      color-stop(#fff),
      to(transparent)
    );
    background-image: linear-gradient(
      360deg,
      #fff,
      #fff,
      transparent
    ) !important;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
</style>
