<template>
  <div>
    <section
      class="gi-offer-section overflow-hidden py-[10px] max-[767px]:py-[30px]"
    >
      <div
        class="mx-auto min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="flex w-full flex-wrap">
          <div
            class="wow fadeInUp w-[33.33%] w-full max-[767px]:w-full md:flex"
            data-wow-duration="2s"
          >
            <div
              v-for="(item, index) in banners"
              :key="index"
              class="gi-ofr-banners px-3"
            >
              <div
                class="gi-bnr-body relative flex flex-row overflow-hidden py-3"
              >
                <nuxt-link :to="item.url">
                  <div class="gi-bnr-img relative w-full">
                    <img :src="item.image" alt="banner" class="w-full" />
                  </div>
                </nuxt-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  defineProps({
    banners: {
      type: Array,
      default: () => [],
    },
  });
</script>
