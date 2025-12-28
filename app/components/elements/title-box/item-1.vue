<template>
  <v-skeleton-loader
    v-if="loading"
    class="rounded-xl"
    width="50%"
    height="100%"
  />
  <v-hover v-else v-slot="{ hover }">
    <div :class="[boxCard, { 'box-card-hover': hover }]" class="p-4">
      <base-row no-gutters>
        <base-col cols="12">
          <div :class="imageStyle" class="m-2">
            <nuxt-icon
              v-if="stepImage?.includes('mdi')"
              size="70"
              dark
              color="white"
            >
              {{ stepImage }}
            </nuxt-icon>

            <base-img
              v-else
              contain
              :src="stepImage"
              width="80%"
              height="80%"
            />
          </div>
        </base-col>
        <base-col cols="10" class="m-2 my-4">
          <h3>
            {{ title }}
          </h3>
          <small class="my-2 ml-5">
            {{ desc }}
          </small>
        </base-col>
      </base-row>
    </div>
  </v-hover>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the image card
       */
      stepImage: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       *the title of the card
       */
      title: {
        type: String,
        default: "اندوسکوپی گوش",
      },

      /**
       * the desc of the card
       */
      desc: {
        type: String,
        default: `لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
          سطرآنچنان`,
      },

      /**
       * the class for card
       */
      boxCard: {
        type: String,
        default: "box-card",
      },

      /**
       * the style for image
       */
      imageStyle: {
        type: String,
        default: "image-style",
      },

      /**
       * loading for skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .box-card {
    border-radius: 55px;
    transition:
      background-color 0.5s,
      box-shadow 0.3s;
  }
  .box-card:hover {
    background-color: white;
    box-shadow: 0 10px 25px #2077f22a;
    transition:
      background-color 0.5s,
      box-shadow 0.5s;
  }
  .image-style {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100px;
    width: 100px;
    border-radius: 42px;
    box-shadow: 0 0 40px 4px rgba(0, 174, 255, 0.637);
    background-image: linear-gradient(
      to bottom,
      var(--tertiary),
      var(--primary)
    ) !important;
  }
</style>
