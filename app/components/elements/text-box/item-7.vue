<template>
  <base-skeleton v-if="loading" width="100%" height="200px" />
  <base-card v-else :class="classCard" :aspect-ratio="aspectRatio" class="p-6">
    <base-card-title class="flex items-center justify-between">
      <div class="flex items-center">
        <div class="flex items-baseline gap-4">
          <h5 :class="classTitle"> {{ title }} </h5>
          <h6 v-if="label" :class="classLabel"> {{ label }} </h6>

          <form-rating
            v-if="isRating"
            readonly
            :length="5"
            size="sm"
            class="ltr !pb-0"
            :model-value="rating"
            density="compact"
            :active-color="colorRating"
            :color="colorRating"
          />
        </div>
      </div>
      <div class="flex items-center">
        <p :class="classDate">
          {{ formatDatetime(date, " jDD jMMMM jYYYY ") }}
        </p>
      </div>
    </base-card-title>

    <base-card-text class="!p-0">
      <p :class="classDesc"> {{ desc }} </p>
    </base-card-text>
  </base-card>
</template>

<script setup>
  defineProps({
    aspectRatio: {
      type: [Number, undefined],
      default: undefined,
    },

    //  card style
    classCard: {
      type: String,
      default: " rounded-16",
    },
    //  title style
    classTitle: {
      type: String,
      default: "text-16 font-bold tertiary-text",
    },
    //  label style
    classLabel: {
      type: String,
      default: "text-16 font-bold tertiary-text",
    },
    // rating user
    rating: {
      type: Number,
      default: 5,
    },
    // rating user
    colorRating: {
      type: String,
      default: "yellow",
    },
    // has rating user
    isRating: {
      type: Boolean,
      default: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    // style left text
    classDate: {
      type: String,
      default: "text-12  tertiary-text",
    },
    // description comment
    desc: {
      type: String,

      default: "",
    },
    //style description comment
    classDesc: {
      type: String,

      default: "font-normal text-16  tertiary-text",
    },

    // title right text
    title: {
      type: String,
      default: "",
    },
    // label right text
    label: {
      type: String,
      default: "",
    },
    // date left text

    date: {
      type: String,
      default: "",
    },
  });
</script>
