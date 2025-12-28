<template>
  <v-card class="relative z-20 rounded-16" color="white" elevation="0">
    <v-card-text>
      <base-row no-gutters>
        <base-col cols="12" class="flex items-center">
          <v-avatar size="60">
            <base-img :src="img" />
          </v-avatar>
          <span class="black-text mr-4 flex flex-col">
            <p class="text-20 font-black">{{ title }}</p>
            <p class="gray-text text-11">{{ subtitle }}</p>
          </span>
        </base-col>
        <base-col cols="12" class="mb-2 mt-5">
          <p class="gray-text text-16">
            {{ desc }}
          </p>
        </base-col>
      </base-row>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       *the url of the img
       */
      img: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the title of the item
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the subtitle of the item
       */
      subtitle: {
        type: String,
        default: "",
      },

      /**
       * the desc of the item
       */
      desc: {
        type: String,
        default: "",
      },
    },
  };
</script>
