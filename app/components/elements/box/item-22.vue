<template>
  <div
    v-bind="$display.mdAndUp ? props : ''"
    class="box-item-24 group cursor-pointer overflow-hidden rounded-12 bg-white"
  >
    <div
      class="relative bg-blue-soft-frost after:absolute after:inset-0 after:bg-blue-soft-frost after:opacity-50"
    >
      <base-img
        :src="playIcon"
        width="30px"
        class="!absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
      />
      <base-img
        id="video-cover"
        :src="img"
        class="with-transition !h-[231px] transition-all duration-300 group-hover:!h-[127px]"
      />
    </div>
    <div class="details bg-white p-4">
      <div class="mb-3 flex justify-between sm:mb-4 md:mb-5">
        <span
          v-if="date"
          class="flex items-center text-12 font-normal leading-14 text-dark-gray"
          >{{ formatDatetime(date, "jDD jMMMM jYYYY") }}</span
        >
        <span
          class="flex items-center gap-1 text-12 font-normal leading-14 text-dark-gray"
        >
          <base-img :src="timeLogo" width="15px" />
          <span class="pading-top">{{ readingTime }} دقیقه </span>
        </span>
      </div>
      <h6
        class="with-transition mb-0 line-clamp-1 h-[24px] text-14 font-extrabold text-dark-gray sm:text-16 group-hover:sm:mb-5"
      >
        {{ title }}
      </h6>
      <div
        class="with-transition line-clamp-4 h-0 overflow-hidden text-justify text-12 font-normal leading-18 text-dark-gray opacity-100 group-hover:h-[84px] group-hover:opacity-80 sm:text-14 sm:leading-21"
        v-html="desc"
      />
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    /**
     * image for above title
     */
    img: {
      type: String,
      required: true,
    },

    playIcon: {
      type: String,
      default: "/img/video/play.svg",
    },

    /**
     * the title of the article
     */
    title: {
      type: String,
      required: true,
    },

    /**
     * description of the article
     */
    desc: {
      type: String,
      required: true,
    },

    /**
     *The date of creation
     */
    date: {
      type: String,
      required: true,
    },

    /**
     * Time to read the article
     */
    readingTime: {
      type: Number,
      required: true,
    },
  });

  const timeLogo = "/img/article/timelogo.webp";
</script>

<style scoped lang="scss">
  .box-item-24 {
    .center-position {
      top: 45%;
      right: 45%;
    }

    .pading-top {
      padding-top: 1px;
    }
  }
</style>
