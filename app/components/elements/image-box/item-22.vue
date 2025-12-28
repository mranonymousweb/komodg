<template>
  <base-row noGutters :class="contentClassComputed">
    <base-col cols="3" class="pe-2">
      <base-img
        :src="img"
        :max-width="imgWidth"
        class="overflow-hidden rounded-6"
      />
    </base-col>
    <base-col cols="9" class="flex h-auto flex-col justify-between">
      <div class="text-14 font-bold text-dark-gray">{{ title }}</div>
      <div class="flex justify-between">
        <span class="text-14 text-dark-gray">{{ count }} عدد</span>
        <span class="text-14 text-dark-gray">
          <span class="font-bold text-dark-gray"> {{ price }}</span>
          تومان
        </span>
      </div>
    </base-col>
    <base-col cols="12">
      <div class="align-center mb-5 mt-5 flex justify-center">
        <base-btn
          variant="text"
          class="bg-transparent !text-dark-gray"
          @click="isOpen = !isOpen"
        >
          <div class="flex items-center gap-1">
            <span> بیشتر </span>
            <span>
              <nuxt-icon
                name="mdi:chevron-down"
                class="text-22 text-dark-gray"
              />
            </span>
          </div>
        </base-btn>
      </div>
    </base-col>
    <base-col
      cols="12"
      class="with-transition overflow-hidden"
      :class="isOpen ? 'max-h-96' : 'max-h-0'"
    >
      <!-- <div class="flex justify-center align-center mb-6">
        <base-btn
          class="text-white bg-primary font-extrabold text-16 w-52 h-12 rounded-16"
        >
          لینک دانلود
        </base-btn>
      </div> -->

      <!-- <elements-text-box-item-5
        isNoGutters
        title="نام کاربری"
        :subTitle="userName"
        horizontal
        titleClass="text-start font-bold text-14 text-dark-gray"
        subTitleClass="text-end font-normal text-14 text-dark-gray"
        class="px-15 mb-6"
      />
      <elements-text-box-item-5
        title="رمز عبور"
        :subTitle="password"
        titleClass="text-start font-bold text-14 text-dark-gray"
        subTitleClass="text-end font-normal text-14 text-dark-gray"
        horizontal
        class="px-15"
      /> -->
      <elements-text-box-item-5
        v-for="(item, index) in details"
        :key="item?.attribute_id + item?.create_by ?? index"
        isNoGutters
        :title="item?.attribute?.name"
        :subTitle="item?.title"
        horizontal
        titleClass="text-start font-bold text-14 text-dark-gray"
        subTitleClass="text-end font-normal text-14 text-dark-gray"
        class="px-15 mb-6"
      />
    </base-col>
  </base-row>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// props/emits /////

  const props = defineProps({
    img: {
      type: String,
      default: "img/default.jpg",
    },
    imgWidth: {
      type: String,
      default: "120px",
    },
    title: {
      type: String,
      default: "عنوان",
    },
    count: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      default: 0,
    },
    contentClass: {
      type: String,
      default: "",
    },
    // userName: {
    //   type: String,
    //   default: "",
    // },
    // password: {
    //   type: String,
    //   default: "",
    // },
    details: {
      type: [Array, Object],
      default: () => [],
    },
  });

  ///// refs /////
  const isOpen = ref(false);
  ///// composables/stores /////

  ///// computed /////
  const contentClassComputed = computed(() => {
    return twMerge("pt-6 px-3 border-[#ffffff] ", props.contentClass ?? "");
  });

  ///// watchers /////

  ///// functions /////

  ///// lifecycle /////
</script>
