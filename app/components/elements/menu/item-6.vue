<template>
  <base-row no-gutters class="justify-space-between">
    <base-col cols="6" class="lg:mr-5">
      <v-list flat class="transparent-bg flex items-center">
        <v-list-item-group v-for="(item, index) in items.child" :key="index">
          <v-list-item
            :ripple="false"
            class="mt-3"
            @click="handleMenuItemClick(index)"
          >
            <v-list-item-title class="menu-item">
              <small class="xs-text font-weight-bold mx-2 cursor-pointer">
                {{ item?.title }}
              </small>
              <div class="mr-2" :class="{ active: activeItem === index }" />
            </v-list-item-title>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </base-col>
    <base-col lg="5" md="6" class="flex">
      <base-row no-gutters class="mt-2 items-center justify-center">
        <base-col cols="3" class="">
          <base-btn
            block
            large
            :ripple="false"
            elevation="0"
            color="var(--light-gray)"
            class="rounded-pill"
          >
            <span class="font-weight-bold xs-text"> ورود به سایت </span>
          </base-btn>
        </base-col>
        <base-col cols="3" class="mx-5 lg:mr-3">
          <base-btn
            large
            block
            :ripple="false"
            elevation="0"
            color="var(--light-gray)"
            class="rounded-pill"
          >
            <span class="font-weight-bold xs-text">لغو نوبت </span>
          </base-btn>
        </base-col>
        <base-col cols="4" class="flex justify-center">
          <base-btn
            dark
            elevation="0"
            class="rounded-pill btn-gradient_tertiary"
            @click="$router.push('/appointment')"
          >
            <small class="xs-text py-0"> نوبت دهی اینترنتی </small>
          </base-btn>
        </base-col>
      </base-row>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       *the array of the items
       */
      items: {
        type: Array,
        default: () => [],
      },
    },

    data() {
      return {
        activeItem: null,
      };
    },

    methods: {
      handleMenuItemClick(index) {
        this.activeItem = index;
        this.$router.push("/");
      },
    },
  };
</script>

<style scoped lang="scss">
  .active {
    width: 20px;
    height: 3px;
    background-color: var(--tertiary);
    margin-top: 2px;
  }
  .transparent-bg {
    background-color: transparent;
  }
</style>
import { push } from 'core-js/core/array'; import { push } from
'core-js/core/array';
