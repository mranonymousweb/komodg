<template>
  <base-skeleton v-if="loading" width="100%" height="400px" />
  <div
    v-else
    class="box-item-24 h-full w-full cursor-pointer overflow-hidden rounded-lg"
  >
    <base-img
      cover
      :aspect-ratio="16 / 9"
      :src="img ? img : '/svg/logo.webp'"
      class="height-img with-transition bg-white"
    />

    <div class="z-bg bg-white p-4">
      <div class="mb-4">
        <template v-if="categories.length">
          <span
            v-for="(category, index) in categories"
            :key="index"
            class="text-14 text-primary"
          >
            {{ category.title }}
          </span>
        </template>
        <span v-else class="text-14 text-primary"> &nbsp; </span>
      </div>
      <h6
        class="mb-4 h-12 overflow-hidden text-14 font-bold text-dark-gray md:text-16"
      >
        {{ title }}
      </h6>
      <div
        class="with-transition content-box break-words text-justify text-14 text-dark-gray"
        v-html="desc"
      />
      <div class="my-4 flex items-center">
        <span class="pl-2">
          <base-img
            :src="profileImg ? profileImg : '/img/logo.png'"
            alt="Author"
            class="overflow-hidden rounded-full"
            width="25px"
            height="25px"
          />
        </span>
        <span class="text-12 leading-4 text-dark-gray">
          نویسنده: {{ fullName }}
        </span>
      </div>
      <div class="flex items-center justify-between">
        <span
          v-if="date"
          class="text-gray flex items-center rounded-8 bg-blue-haze/50 px-2 py-1 text-12 leading-4"
        >
          {{ formatDatetime(date, " jDD jMMMM jYYYY ") }}
        </span>
        <span
          class="text-gray flex items-center rounded-8 bg-blue-haze/50 px-2 py-1 text-12 leading-4"
        >
          <span> زمان مطالعه :</span>
          <span>{{ readingTime }} دقیقه </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    img: {
      type: String,
      default: "",
    },
    categories: {
      type: [Array, Object],
      default: () => [],
    },
    title: {
      type: String,
      default: "",
    },
    desc: {
      type: String,
      default: "",
    },
    profileImg: {
      type: String,
      default: "",
    },
    fullName: {
      type: String,
      default: "",
    },
    readingTime: {
      type: Number,
      default: 0,
    },
    date: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });
</script>

<style lang="scss" scoped>
  .box-item-24 {
    $this: &;

    .height-img {
      height: 220px !important;
    }

    .content-box {
      @apply line-clamp-4;
      height: 86px !important;
    }

    &:hover {
      .height-img {
        height: 155px !important;
      }

      .content-box {
        @apply line-clamp-[7];
        height: 151px !important;
      }
    }
  }
</style>
