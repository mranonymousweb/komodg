<template>
  <div>
    <div class="box-item-24 cursor-pointer overflow-hidden rounded-12">
      <div class="blue-frost-bg">
        <base-img
          :src="img"
          class="with-transition height-img height-img-hover"
        />
      </div>
      <div class="details bg-white p-4">
        <div class="mb-4">
          <span class="text-12 font-normal text-primary sm:text-14">
            {{ preTitle }}
          </span>
        </div>
        <h6
          class="height-fix-50 two-leading-text mb-2 text-14 font-extrabold text-dark-gray sm:mb-6 sm:text-16"
        >
          {{ title }}
        </h6>
        <div
          class="with-transition mb-5 text-justify text-12 font-normal leading-18 text-dark-gray sm:text-14 sm:leading-21"
          :class="
            isHovering
              ? 'height-fix-174 seven-leading-text'
              : 'four-leading-text height-fix-86'
          "
          v-html="desc"
        />
        <div class="mb-5 flex items-center">
          <span class="pl-2">
            <base-img
              :src="profileImg"
              aspect-ratio="1/1"
              :width="$display.xs ? 20 : 30"
              class="rounded-pill"
            />
          </span>
          <span class="text-12 font-normal leading-20 text-dark-gray">
            نویسنده: {{ fullName }}
          </span>
        </div>
        <div class="justify-space-between flex">
          <span
            class="flex items-center rounded-8 bg-blue-haze/50 px-2 py-1 text-12 font-normal leading-16 text-dark-gray"
            >{{ dateFormatted }}</span
          >
          <span
            class="flex items-center gap-1 rounded-8 bg-blue-haze/50 px-2 py-1 text-12 font-normal leading-16 text-dark-gray"
          >
            <base-img :src="timeLogo" :width="15" />
            <span class="pading-top">{{ readingTime }} دقیقه </span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import moment from "jalali-moment";

  const props = defineProps({
    /**
     * image for above title
     */
    img: {
      type: String,
      required: true,
    },

    /**
     * overline of the title / above the title
     */
    preTitle: {
      type: String,
      default: "سرعنوان",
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
     * profile photo image
     */
    profileImg: {
      type: String,
      required: true,
    },

    /**
     * fullName of the author of article
     */
    fullName: {
      type: String,
      required: true,
    },

    /**
     * The date of creation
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

  const timeLogo = ref("/img/article/timelogo.webp");

  const dateFormatted = computed(() => {
    return moment(new Date(props.date)).locale("fa").format("jDD jMMMM jYYYY");
  });
</script>

<style scoped lang="scss">
  .box-item-24 {
    .height-fix-50 {
      height: 50px;
    }

    .height-fix-86 {
      height: 86px;
    }
    .height-img {
      height: 220px;
    }

    .height-fix-174 {
      height: 150px;
    }

    .pading-top {
      padding-top: 1px;
    }

    &:hover {
      .height-img-hover {
        height: 155px;
      }
    }
  }
</style>
