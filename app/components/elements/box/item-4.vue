<template>
  <div class="flex flex-col items-center justify-center px-2 text-center">
    <span>
      <base-img
        :src="image"
        :width="$display.smAndDown ? '50px' : '70px'"
        :height="$display.smAndDown ? '50px' : '70px'"
        contain
      />
    </span>

    <base-animated-counter :isIntersecting="isIntersecting" :target="number">
      <template #default="{ number: _number }">
        <h1
          class="font-weight-black my-0 py-0"
          :class="$display.smAndDown ? 'text-28' : 'extra-large-text'"
        >
          {{ _number }}+
        </h1>
      </template>
    </base-animated-counter>
    <p class="text-no-wrap text-14 font-bold md:text-18">{{ subtitle }}</p>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * this is image url
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the number of the items
       */
      number: {
        type: Number,
        default: 100,
      },

      /**
       * the subtitle of the item
       */
      subtitle: {
        type: String,
        default: "پروژه تکمیل شده",
      },

      /**
       *The visible flag of the component is in the viewport, its animation starts or not.
       */
      isIntersecting: {
        type: Boolean,
        required: true,
      },
    },

    data() {
      return {
        count: 0,
        intervalId: null,
      };
    },
  };
</script>

<style scoped lang="scss">
  .extra-large-text {
    font-size: 50px;
  }
</style>
