<template>
  <div>
    <base-skeleton v-if="loading" width="100%" height="144px" />
    <template v-else>
      <div
        v-if="$display.mdAndUp"
        class="z-bg flex gap-2 rounded-16 bg-white px-6 py-8"
      >
        <div
          class="rounded-full text-neutral-content md:!h-[80px] md:!w-[80px]"
        >
          <base-img
            class="rounded-full"
            cover
            :src="image ? image : 'img/default.jpg'"
            :aspect-ratio="1 / 1"
            height="80px"
            width="80px"
          />
        </div>
        <div>
          <p class="mb-auto text-16 font-bold text-dark-gray">{{ title }}</p>
          <p class="text-justify text-14 text-dark-gray">{{ desc }}</p>
        </div>
      </div>
      <div v-else class="my-6 gap-2 rounded-16 bg-white p-3">
        <div class="align-center flex gap-2">
          <div class="h-[40px] w-[40px] rounded-full text-neutral-content">
            <base-img
              class="rounded-full"
              cover
              :src="image ? image : 'img/default.jpg'"
              :aspect-ratio="1 / 1"
              height="40px"
              width="40px"
            />
          </div>
          <p class="text-16 font-bold text-dark-gray">{{ title }}</p>
        </div>

        <div>
          <p class="break-words text-justify text-13 text-dark-gray">{{
            desc
          }}</p>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
  defineProps({
    image: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "",
    },
    desc: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });
</script>

<style lang="scss" scoped></style>
