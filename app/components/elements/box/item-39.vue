<template>
  <div class="mx-auto !max-w-[1600px]">
    <div class="gi-breadcrumb mb-[40px]">
      <div
        class="relative mx-auto flex w-full flex-wrap items-center justify-between"
      >
        <div class="flex w-full flex-wrap">
          <div class="w-full">
            <div
              class="gi_breadcrumb_inner m-0 flex flex-wrap rounded-b-[5px] border-[1px] border-t-[0] border-solid border-[#eee] p-[15px]"
            >
              <!-- <div class="px-[12px]">
                <h2
                  class="gi-breadcrumb-title font-Poppins mx-auto my-[0] block text-[15px] font-semibold capitalize leading-[22px] text-[#4b5966] max-[767px]:mb-[5px] max-[767px]:text-center"
                >
                  صفحه محصول
                </h2>
              </div> -->
              <div class="flex items-center justify-end px-[12px]">
                <!-- gi-breadcrumb-list start -->
                <base-breadcrumb
                  :breadcrumbs="breadcrumbs"
                  class="items-center"
                >
                  <template #default="{ item, index }">
                    <span
                      v-if="index === breadcrumbs.length - 1"
                      class="text-15 text-primary"
                    >
                      {{ item.title }}
                    </span>
                  </template>
                </base-breadcrumb>
                <!-- gi-breadcrumb-list end -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    breadcrumbs: {
      type: Array,
      default: () => [],
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
