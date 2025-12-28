<template>
  <v-card class="rounded-16" elevation="0" :style="{ width: width }">
    <v-card-text
      class="relative flex items-center justify-center py-2 py-4"
      :class="$display.smAndDown ? 'px-2' : 'px-6'"
    >
      <span
        v-if="backIcon || image"
        class="custom-img-pos"
        :style="$display.xs ? 'right: 2%' : 'right: 2.5%'"
      >
        <base-btn v-if="backIcon" icon @click="backBtn">
          <nuxt-icon class="mr-n3">mdi-chevron-right</nuxt-icon>
        </base-btn>
        <base-img v-else :width="$display.xs ? '15px' : '20px'" :src="image" />
      </span>
      <div
        class="justify-space-between flex items-center"
        :style="$display.smAndDown ? 'width:85%' : 'width:93%'"
      >
        <h3 class="black-text text-14 sm:text-19">{{ title }} </h3>
        <span
          v-if="hasBtn"
          class="medium-gray-text flex cursor-pointer items-center justify-end text-10 sm:text-14"
          @click="$router.push(btnLink)"
        >
          <p class="mx-0 px-0"> {{ btnText }} </p>
          <nuxt-icon
            v-if="$display.smAndDown ? 'small' : 'medium'"
            color="var(--medium-gray)"
            class="mx-0 px-0"
            >mdi-chevron-left</nuxt-icon
          >
        </span>
      </div>
      <span
        class="bottom-style"
        :style="$display.smAndDown ? 'width:83%' : 'width:90%'"
      />
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**the url of the img */
      image: {
        type: String,
        default: "",
      },

      /**the width of the card */
      width: {
        type: String,
        default: "",
      },

      /**shows the existence of the btn , if declared , shows the btn */
      hasBtn: {
        type: Boolean,
        required: false,
      },

      /**the title of the btn */
      btnText: {
        type: String,
        default: "محصولات بیشتر",
      },

      /**the title of the heading */
      title: {
        type: String,
        required: true,
      },

      /**shows the existence of the back btn */
      backIcon: {
        type: Boolean,
        required: false,
      },

      /**the link of the  btn */
      btnLink: {
        type: String,
        default: "/products",
      },
    },

    emits: ["goBack"],

    methods: {
      backBtn() {
        if (this.$route.path !== "/dashboard") this.$router.go(-1);
        this.$emit("goBack");
      },
    },
  };
</script>

<style scoped lang="scss">
  .bottom-style {
    position: absolute;

    height: 5px;
    background-color: black;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }

  .custom-img-pos {
    position: absolute;

    top: 50%;
    transform: translateY(-50%);
  }
</style>
