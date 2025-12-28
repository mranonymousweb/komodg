<template>
  <div class="">
    <layout-drawer-right v-model="menu" />
    <base-row
      no-gutters
      class="height-fit custom-menu mt-2 grow-0 items-center overflow-hidden"
    >
      <base-col
        v-if="$display.smAndUp"
        cols="6"
        sm="9"
        class="light-blue-bg menuContainer my-auto mt-20 flex items-center"
      >
        <base-row no-gutters class="black-text expand flex">
          <base-col cols="9">
            <!-- <span
              v-if="loading"
              class="flex items-center my-auto"
              data-aos="fade-up"
            >
              <v-skeleton-loader
                v-for="i in 4"
                :key="i"
                class="px-2 mt-2"
                type="text"
                width="80px"
              >
              </v-skeleton-loader>
            </span> -->
            <header-menu-toolbar :itemMenu="items" />
            <!-- :itemMenu="items" -->
          </base-col>
          <base-col cols="3">
            <!-- <span v-if="loading" class="flex items-center justify-end my-auto">
              <v-skeleton-loader class="px-2 mt-2" type="text" width="80px">
              </v-skeleton-loader>
            </span>
            <div v-else class="expand flex items-center justify-end"> </div> -->
          </base-col>
        </base-row>
      </base-col>
      <base-col v-else cols="6" class="flex items-center px-7">
        <base-btn icon dark>
          <nuxt-icon large dark @click.stop="menu = !menu">
            mdi-menu
          </nuxt-icon>
        </base-btn>
      </base-col>
      <base-col cols="6" sm="3" class="flex items-center justify-end px-7">
        <span
          class="flex cursor-pointer flex-col items-center"
          data-aos="fade-up"
          data-aos-delay="200"
          @click="$router.push('/')"
        >
          <base-img
            :src="logo"
            contain
            width="71px"
            max-height="50px"
            :aspect-ratio="1 / 1"
          />
          <base-img :src="logoSubtitle" contain width="101px" />
        </span>
      </base-col>
    </base-row>
  </div>
</template>

<script>
  import { useServices } from "@/services";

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
       * the url for subtitle logo
       */
      logoSubtitle: {
        type: String,
        required: true,
      },
    },

    emits: ["showDrawer"],
    data() {
      return {
        drawer: false,
        group: null,

        search: "",
        timeOutId: null,
        searchItems: [],
        isLoading: false,
        inputValue: "",
        menu: false,
      };
    },

    watch: {
      search() {
        clearTimeout(this.timeOutId);
        this.timeOutId = setTimeout(async () => {
          try {
            if (!this.search) {
              this.searchItems = [];
              this.inputValue = "";

              return;
            }

            const services = useServices();

            this.isLoading = true;
            const data = new FormData();
            data.append("search", this.search);
            const response = await services.product.filter(data);
            this.searchItems = response.data;
            console.log("responseFilter", response);
          } catch (error) {
            showErrorMessage(error);
          } finally {
            this.isLoading = false;
          }
        }, 1000);
      },
    },

    methods: {
      showDrawer() {
        this.$emit("showDrawer");
      },

      truncate(text, length) {
        if (text && text.length > length) {
          return text.slice(0, length) + "...";
        }

        return text;
      },

      onChange(event) {
        if (!event) return;

        this.$router.push(`/products/${event}`);
        document.activeElement.blur();
        this.inputValue = "";
        this.search = "";
        this.searchItems = [];
      },

      onEnter() {
        this.$router.push(`/products?search=${this.search}`);
        document.activeElement.blur();
        this.inputValue = "";
        this.search = "";
        this.searchItems = [];
      },
    },
  };
</script>

<style lang="scss">
  .search-input {
    border-radius: 15px !important;
    width: 100% !important;
    padding: 0 4px;
  }
</style>

<style scoped lang="scss">
  .custom-menu {
    width: 100% !important;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);

    z-index: 999;
    top: 0;
  }
  .menuContainer {
    min-height: 51px;
  }

  .shop-icon {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45px;
    height: 45px;
    padding: 10px;
  }
  .notif-box {
    position: absolute;
    right: 5px;
    top: 8px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background-color: red;
    color: white;
    font-size: 0.6rem;
    z-index: 2;
  }
  .height-fit {
    max-height: 113px;
  }
</style>

<style lang="scss">
  .base-btn--active.active-btn-bg:not(:hover)::before {
    background-color: transparent;
  }
</style>
