<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="flex flex-wrap justify-evenly md:justify-start">
      <div class="w-full sm:w-10/12">
        <div
          class="py-13 mx-auto h-full w-full animate-pulse rounded-xl bg-gray-200"
        />
      </div>
      <div class="w-full">
        <div class="flex flex-wrap">
          <div
            v-for="i in 4"
            :key="i"
            class="my-2 flex w-1/4 px-1 sm:mr-2 sm:px-0 md:mr-0 md:block lg:my-4"
          >
            <div
              class="mx-md-3 h-20 w-4/5 animate-pulse cursor-pointer rounded-xl bg-gray-200"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Content State -->
    <div v-else class="flex flex-wrap justify-center md:justify-start">
      <div v-if="$display.mdAndUp">
        <div class="w-full">
          <base-img
            v-if="images?.length || largeImage"
            :src="largeImage ?? images[0]"
            class="mx-auto aspect-square h-full w-full rounded-xl object-contain"
          />
        </div>
        <div class="mt-4 w-full">
          <div class="flex flex-wrap gap-2">
            <div
              v-for="(item, i) in images"
              :key="i"
              class="flex w-1/4 overflow-hidden rounded-12 border border-white p-2 md:block"
            >
              <div
                class="mx-md-3 relative flex w-full cursor-pointer items-center rounded-xl"
                :class="{ 'blur-sm': i === 3 }"
                @click="openDialog(i)"
              >
                <img
                  :src="item"
                  class="aspect-square h-full w-full bg-white object-contain"
                />
                <div
                  v-if="i === 3"
                  class="absolute inset-0 flex items-center justify-center bg-black/40"
                >
                  <svg
                    class="h-8 w-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="relative w-full">
        <base-swiper
          :sizes="sizes"
          :items="images"
          :loading="loading"
          hasPagination
          class=""
        >
          <template #default="{ item }">
            <div>
              <base-img :src="item" max-height="300px" />
            </div>
          </template>
        </base-swiper>
      </div>
      <base-img-slider-dialog
        v-model="model"
        :gallery="gallery"
        :title="title"
        :index="initIdx"
      />
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    gallery: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const sizes = {
    xxs: "1",
    xs: "1",
    sm: "1",
    md: "1",
    lg: "1",
    xl: "1",
  };

  const largeImage = ref(null);
  const images = ref([]);
  const model = ref(false);
  const initIdx = ref(0);

  watch(
    () => props.gallery,
    () => {
      images.value = props.gallery?.slice(0, 4);
    },
    { immediate: true },
  );

  const openDialog = (i) => {
    initIdx.value = i;
    model.value = true;
  };
</script>

<style lang="scss" scoped></style>
