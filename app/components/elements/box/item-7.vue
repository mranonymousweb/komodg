<template>
  <v-card
    :class="{ 'active-cart': isActive }"
    elevation="0"
    width="90% "
    class="rounded-xl"
    @mouseover="isActive = true"
    @mouseleave="isActive = false"
  >
    <v-card-text class="p-3">
      <div>
        <base-img width="100%" height="100px" contain :src="url" />
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       *  the url of the element
       */
      url: {
        type: String,
        default: "",
      },
    },

    data() {
      return {
        isActive: false,
      };
    },
  };
</script>

<style scoped lang="scss">
  .active-cart {
    box-shadow: 0px 5px 10px rgba(70, 69, 69, 0.1) !important;
  }
</style>
