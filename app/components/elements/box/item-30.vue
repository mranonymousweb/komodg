<template>
  <div
    class="flex w-full flex-row-reverse items-center justify-between rounded-12 bg-primary p-1 md:flex-row md:items-center md:justify-start"
  >
    <base-btn
      class="flex items-center justify-end text-16 font-normal text-white md:mr-0"
      @click="isDropdownOpen = !isDropdownOpen"
    >
      <span> نمایش بر اساس </span>

      <nuxt-icon
        size="md"
        :name="isDropdownOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'"
        class="relative top-1 md:hidden"
      />
    </base-btn>

    <!-- دکمه‌ها برای حالت دسکتاپ -->
    <div class="hidden flex-wrap md:flex md:gap-7">
      <base-btn
        v-for="button in buttons"
        :key="button.id"
        :id="button.id"
        size="sm"
        :disabled="loading"
        :variant="vModel == button.id ? 'flat' : 'text'"
        :class="
          vModel == button.id
            ? 'bg-white text-primary'
            : 'bg-primary text-white'
        "
        class="p-2 text-16 font-normal focus:bg-white focus:text-primary"
        @click="setSort(button)"
      >
        {{ button.name }}
        <!-- {{ button.name }} -->
      </base-btn>
    </div>
    <!-- دکمه‌ها برای حالت موبایل -->
    <div class="w-full md:hidden">
      <div
        v-if="isDropdownOpen"
        class="absolute left-4 z-10 ml-auto mt-8 flex flex-col gap-3 rounded-12 bg-primary p-2 shadow-lg"
      >
        <base-btn
          v-for="button in buttons"
          :key="button.id"
          :id="button.id"
          :loading="loading"
          size="sm"
          :variant="vModel == button.id ? 'flat' : 'text'"
          :class="
            vModel == button.id
              ? 'bg-white text-primary'
              : 'bg-primary text-white'
          "
          class="w-full text-center text-16 font-normal"
          @click="setSort(button)"
        >
          {{ button.name }}
        </base-btn>
      </div>
    </div>

    <p class="p-4 text-white md:hidden" @click="dialog = true">فیلتر</p>

    <base-dialog v-model="dialog" contentClass="!rounded-12">
      <product-filter />
    </base-dialog>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Object,
    required: true,
  });

  defineProps({
    buttons: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const isDropdownOpen = ref(false);
  const dialog = ref(false);

  const setSort = (item) => {
    vModel.value = item.id;
    isDropdownOpen.value = false;
  };
</script>
