<template>
  <base-row
    no-gutters
    class="menu-border height-fit items-center overflow-hidden"
  >
    <base-col cols="8" class="flex h-full items-center">
      <div class="black-text flex items-center">
        <span v-if="!$display.xs" class="pr-2 sm:pr-4">
          <span class="cursor-pointer" @click="$router.push('/')">
            <base-img :src="logo" contain width="55px" />
          </span>
        </span>
        <span v-if="$display.smAndUp" class="flex h-full items-center">
          <span v-if="loading" class="mt-3 flex items-center pl-3">
            <v-skeleton-loader
              v-for="i in 5"
              :key="i"
              class="px-2"
              type="text"
              width="80px"
            />
          </span>
          <span v-else>
            <span v-for="(item, index) in items" :key="index" class="pr-4">
              <base-btn
                text
                class="active-btn-bg button m-0 p-0"
                color="black"
                :to="item?.url"
                :ripple="false"
              >
                {{ item?.title }}
              </base-btn>
            </span>
          </span>
        </span>

        <span v-else class="mr-1">
          <base-btn icon @click.stop="showDrawer()">
            <nuxt-icon color="black" large>mdi-menu</nuxt-icon>
          </base-btn>
        </span>
      </div>
    </base-col>
    <base-col cols="4">
      <div class="mx-0 flex items-center justify-end px-0">
        <span
          class="flex cursor-pointer items-center"
          @click="
            $store.state.userData !== null
              ? $router.push('/dashboard')
              : $router.push('/login')
          "
        >
          <base-img class="ml-2" src="/img/icons/user.svg" width="20px" />
          <v-tooltip bottom>
            <template #activator="{ props }">
              <span v-bind="props" class="leading-16">
                <p class="text-no-wrap cursor-pointer text-10 sm:text-12">
                  {{ $store.state.userData ? "خوش آمدید" : "وارد نشدید؟" }}
                </p>
                <p
                  class="font-weight-bold text-no-wrap cursor-pointer text-10 sm:text-12"
                >
                  {{
                    $store.state.userData
                      ? $store.state.userData.full_name
                      : "ورود به سایت"
                  }}
                </p>
              </span>
            </template>
            <span>{{ $store.state.userData ? `داشبورد` : `وارد شوید` }}</span>
          </v-tooltip>
        </span>
        <span
          class="shop-icon mr-2 cursor-pointer sm:mr-4"
          @click="$router.push('/cart')"
        >
          <span class="notif-box text-center">{{ basketItems }} </span>
          <base-img src="/svg/shop-bag.svg" width="100%" />
        </span>
      </div>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * the array of the items
       */
      items: {
        type: Array,
        default: () => [],
      },

      /**
       * the logo of the menu
       */
      logo: {
        type: String,
        required: true,
      },

      /**
       * the products count inside cart
       */
      basketItems: {
        type: Number,
        default: 0,
      },

      /**
       * boolean of the skelete loader
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },

    emits: ["showDrawer"],
    data() {
      return {
        drawer: false,
        group: null,
      };
    },

    methods: {
      showDrawer() {
        this.$emit("showDrawer");
      },
    },
  };
</script>

<style scoped lang="scss">
  .menu-border {
    border-bottom: 4px solid black;
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
  }
  .shop-icon {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45px;
    height: 60px;
    background-color: black;
    padding: 10px;
  }
  .notif-box {
    position: absolute;
    left: 5px;
    top: 5px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background-color: red;
    color: white;
    font-size: 0.6rem;
  }
  .height-fit {
    height: 60px;
  }
</style>

<style lang="scss">
  .base-btn--active.active-btn-bg:not(:hover)::before {
    background-color: transparent;
  }
</style>
