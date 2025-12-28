<template>
  <div>
    <base-skeleton
      v-if="loading"
      width="50%"
      height="45px"
      class="rounded-12"
    />
    <div v-else :class="classContainer">
      <div class="flex items-center justify-between">
        <div
          class="styleRightClass flex h-11 w-64 items-center justify-center rounded-r-lg bg-primary pl-6"
        >
          <span
            :class="classTitle"
            class="text-14 font-normal text-white md:text-16"
          >
            {{ title }}
          </span>
        </div>
        <div
          class="styleLeftClass flex h-11 w-64 items-center rounded-md bg-primary pr-6"
        >
          <base-btn
            v-if="hasBtn"
            variant="text"
            class="my-auto flex w-full items-center justify-center text-center"
            :to="btnLink"
          >
            <div class="flex items-center justify-center gap-1">
              <span :class="classBtn" class="text-14 font-normal md:text-16">
                {{ btnText }}
              </span>

              <nuxt-icon
                :class="classBtn"
                name="mdi:arrow-left-thin"
                size="18"
                class="text-center"
              />
            </div>
          </base-btn>
        </div>
      </div>

      <div
        class="!absolute bottom-0 left-3 right-3 mx-auto h-[0.125rem] bg-primary"
      />
    </div>
  </div>
</template>

<script setup>
  defineProps({
    btnText: {
      type: String,
      default: "مشاهده همه",
    },
    btnLink: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      required: true,
    },
    classTitle: {
      type: String,
      default: "",
    },
    classBtn: {
      type: String,
      default: "text-white",
    },
    hasBtn: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    classContainer: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss" scoped>
  .styleRightClass {
    clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
    position: relative;
    overflow: hidden;
  }
  .styleLeftClass {
    clip-path: polygon(0 0, 80% 0%, 100% 100%, 0% 100%);
    position: relative;
    overflow: hidden;
  }
</style>
