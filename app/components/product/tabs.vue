<template>
  <div class="gi-single-pro-tab mt-[40px]">
    <div v-if="loading" class="flex w-full flex-col gap-3">
      <div class="flex gap-3">
        <div class="mb-5 flex gap-4">
          <base-skeleton
            v-for="i in 4"
            :key="i"
            height="40px"
            width="100px"
            class="!rounded-12"
          />
        </div>
      </div>
      <base-skeleton height="40px" width="40%" class="mb-2 !rounded-12" />
      <base-skeleton
        v-for="i in 3"
        :key="i"
        height="20px"
        width="80%"
        class="mb-2 !rounded-12"
      />
    </div>
    <div v-else class="gi-single-pro-tab-wrapper flex flex-col">
      <div
        class="gi-single-pro-tab-nav relative m-auto block w-full text-center"
      >
        <ul id="singleprotab" class="nav-tabs float-right inline-block">
          <li
            v-for="(tab, index) in tabs"
            :key="index"
            class="mb-[5px] ml-auto mr-[5px] inline-block select-none"
            @click="vModel = tab?.key"
          >
            <a
              class="linear relative m-[0] inline-block cursor-pointer rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] px-[28px] py-[8px] text-[15px] font-medium capitalize leading-[0] leading-[24px] text-[#4b5966] transition-all duration-[300ms] hover:border-primary hover:bg-primary hover:text-[#fff]"
              :class="vModel == tab?.key && 'bg-primary text-white'"
            >
              {{ tab.title }}
            </a>
          </li>
        </ul>
      </div>

      <div v-for="(tab, index) in tabs" :key="index">
        <div
          v-show="vModel == tab?.key"
          id="singleTabContent"
          class="wrap-anywhere w-full overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] p-[30px] text-left text-right text-[18px] leading-[1.6] tracking-[0] text-[#202020] transition-all"
        >
          <component :is="tab?.component" v-bind="tab?.bind" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: String,
    default: "",
  });

  ///// props/emits /////
  defineProps({
    /**
     *
     */
    tabs: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
