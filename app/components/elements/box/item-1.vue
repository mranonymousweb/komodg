<template>
  <div v-if="isLoading" class="justify-space-between flex items-center px-2">
    <span class="mt-2 flex flex-col items-center leading-32">
      <v-skeleton-loader
        type="text"
        width="40"
        class="font-weight-black my-0 py-0"
      />

      <v-skeleton-loader
        class="text-no-wrap text-14 font-bold text-primary md:text-16"
        type="text"
        width="100"
      />
    </span>
  </div>
  <div v-else class="justify-space-between flex items-center px-2">
    <span class="mt-2 flex flex-col items-center leading-32">
      <base-animated-counter :isIntersecting="isIntersecting" :target="number">
        <template #default="{ number: _number }">
          <h1
            class="font-weight-black my-0 py-0"
            :class="$display.smAndDown ? 'text-28' : 'text-35'"
          >
            {{ _number }}+
          </h1>
        </template>
      </base-animated-counter>

      <p class="text-no-wrap text-14 font-bold text-primary md:text-16">
        {{ subtitle }}
      </p>
    </span>
  </div>
</template>

<script>
  export default {
    props: {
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

      /**
       * the skelete loader element
       */
      isLoading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>
