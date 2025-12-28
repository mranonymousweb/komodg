<template>
  <div class="flex flex-col items-center justify-center" data-aos="zoom-in">
    <base-row
      no-gutters
      class="justify-space-center items-center"
      :class="textColor"
    >
      <base-col cols="12" class="mt-5 flex items-center justify-center">
        <v-skeleton-loader
          v-if="$store.state.loading"
          width="120px"
          type="text"
        />
        <p v-else class="secondary-text text-12" :class="classLabel">
          {{ label }}
        </p>
      </base-col>
      <base-col cols="12" class="mb-2 mt-3 flex items-center justify-center">
        <v-skeleton-loader
          v-if="$store.state.loading"
          width="200px"
          type="text"
        />
        <h2
          v-else
          class="tertiary-text text-20 font-bold sm:text-32"
          :class="classTitle"
        >
          {{ title }}
        </h2>
      </base-col>
    </base-row>
    <div class="active" />
  </div>
</template>

<script>
  export default {
    props: {
      /**The first text is the site name */
      title: {
        type: String,
        default: "محصولات ما",
      },

      /**
       * text color of the  card
       */
      textColor: {
        type: String,
        default: "white-text",
      },

      /**he first text of the second line comes before the name */
      label: {
        type: String,
        default: "جدیدترین",
      },

      /** style class for title*/
      classTitle: {
        type: String,
        default: "text-20",
      },

      /** style class for label*/
      classLabel: {
        type: String,
        default: "",
      },
    },
  };
</script>

<style scoped lang="scss">
  .active {
    width: 20px;
    height: 3px;
    background-color: var(--green);
    margin-top: 2px;
  }
</style>
