<template>
  <div>
    <v-skeleton-loader v-if="isLoading" width="100%" height="20%" />
    <div v-else class="rounded-16 bg-white p-4 sm:p-6">
      <div
        class="justify-space-between mb-5 flex items-end text-dark-gray sm:items-start sm:justify-start"
      >
        <h3 class="text-12 font-bold sm:text-20">{{ fullName }}</h3>
        <v-rating
          class="rating mx-2"
          dir="ltr"
          no-gutters
          length="5"
          dense
          :model-value="rate"
          readonly
          light
          color="#FFCA0B"
          background-color="#FFCA0B"
          :size="size"
        />
        <span class="mr-0 text-12 sm:mr-auto sm:text-16">
          {{ dateCalculator }} پیش
        </span>
      </div>
      <div class="">
        <p class="text-12 leading-18 text-dark-gray sm:text-16 sm:leading-24">
          {{ desc }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /** the name of the image */
      fullName: {
        type: String,
        default: "نام و نام خانوادگی",
      },

      /** the class of the image name */
      // fullNameClass: {
      //   type: String,
      //   default: "",
      // },

      /** date of the create comment */
      createAt: {
        type: String,
        default: "2024-09-05",
      },

      /**
       * the rate of the product
       */
      rate: {
        type: Number,
        default: 3,
      },

      /** the size of the rating */
      size: {
        type: Number,
        default: 20,
      },

      /**
       * comment of the card
       */
      desc: {
        type: String,
        default: `  لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای
        متنوع با هدف بهبود ابزارهای کاربردی می باشد. لورم ایپسوم متن ساختگی با
        تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.
        چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و
        برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود
        ابزارهای کاربردی می باشد.`,
      },

      /**
       * skelton loader
       */
      isLoading: {
        type: Boolean,
        default: false,
      },
    },

    computed: {
      dateCalculator() {
        return getDifferenceTimeFromNow(this.createAt).join(" ");
      },
    },
  };
</script>

<style lang="scss">
  .break-word {
    word-break: auto-phrase;
  }
</style>
