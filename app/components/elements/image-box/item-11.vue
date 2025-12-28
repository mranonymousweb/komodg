<template>
  <v-card
    class="relative rounded-lg"
    :width="width"
    min-width="300px"
    elevation="0"
  >
    <span class="right-icon p-2" width="30px">
      <base-img width="100%" class="relative p-1" src="/img/Path 15 (1).svg">
        <base-img class="shop-icon" width="23px" src="/img/shop_1_.svg" />
      </base-img>
    </span>
    <span
      class="left-text secondary-text rounded-lg px-2 py-1 text-12 font-extrabold"
      >{{ chipText }}
    </span>
    <v-card-text class="pt-7">
      <div class="justify-space-between flex items-center">
        <span class="img-width">
          <base-img :src="image1" />
        </span>
        <span class="img-width">
          <base-img :src="image2" />
        </span>
        <span class="img-width">
          <base-img :src="image3" />
        </span>
      </div>
      <div class="justify-space-between flex items-center">
        <span>
          <p class="black-text text-18 font-extrabold">{{ title }}</p>
          <p class="dark-gray-text ot- text-13">{{ subtitle }}</p>
        </span>
        <base-btn
          dark
          color="var(--primary)"
          class="rounded-lg text-12 font-extrabold"
          elevation="0"
          height="27px"
          width="120px"
          @click="$router.push(link)"
        >
          مشاهده فروشگاه
        </base-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the first image of the box
       */
      image1: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the second image of the box
       */
      image2: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the third image of the box
       */
      image3: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the title of the box(maybe store name)
       */
      title: {
        type: String,
        default: "فروشگاه بوستانی",
      },

      /**
       *  the subtitle of the box
       */
      subtitle: {
        type: String,
        default: "بیش از 150 محصول",
      },

      /**
       * the text of the chip on top of the box
       */
      chipText: {
        type: String,
        default: "80% رضایت خریداران",
      },

      /**
       * the link of the button on the  box
       */
      link: {
        type: String,
        required: true,
      },

      /**
       * the width of the card (the min width of the card is 300px if want lower should make the image smaller in classes)
       */
      width: {
        type: String,
        default: "",
      },
    },
  };
</script>

<style scoped lang="scss">
  .right-icon {
    position: absolute;
    top: 0;
    right: 15px;
    transform: translateY(-50%);
  }
  .left-text {
    position: absolute;
    background-color: var(--warning);
    top: 0;
    left: 15px;
    transform: translateY(-50%);
  }
  .shop-icon {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
  .img-width {
    width: 90px;
  }
</style>
