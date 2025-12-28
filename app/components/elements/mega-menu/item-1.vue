<template>
  <div class="mega-menu relative">
    <div
      v-if="!loadingHeader"
      elevation="0"
      color="transparent"
      class="z-1 flex items-center"
      height="unset"
    >
      <v-hover v-if="categories.length" v-slot="{ props }">
        <base-btn
          text
          class="active-btn-bg button m-0 p-0"
          color="black"
          :ripple="false"
          elevation="0"
          dark
          v-bind="props"
          @click="hoveredButton = false"
          @mouseenter="
            onMouseEnter({
              title: 'دسته بندی',
              children: categories,
            })
          "
        >
          <nuxt-icon small> mdi-menu </nuxt-icon>
          <span class="mx-1 text-13 font-normal"> دسته بندی </span>
        </base-btn>
      </v-hover>
      <v-divider vertical class="mx-2 my-1" />
      <div v-for="(menuItem, index) in itemMenu" :key="index" class="flex pl-3">
        <v-hover v-slot="{ on }">
          <base-btn
            text
            class="active-btn-bg button m-0 p-0"
            color="black"
            :ripple="false"
            elevation="0"
            dark
            :to="menuItem.url ?? `/products?category=${menuItem.id}`"
            v-on="on"
            @click="hoveredButton = false"
            @mouseenter="onMouseEnter(menuItem)"
          >
            <base-img :src="menuItem?.icon" contain width="16px" />
            <span class="mx-1 text-13 font-normal">
              {{ menuItem.title }}
            </span>
          </base-btn>
        </v-hover>
      </div>
    </div>
    <v-slide-y-transition>
      <v-card
        v-if="hoveredButton && arrayList && arrayList.length > 0"
        class="container-card rounded-0 custom-shadow"
        @mouseleave="((hoveredButton = false), clearCategory())"
      >
        <v-card-text class="flex">
          <div
            class="category-container mt-n3 mr-n3 relative shrink-0 overflow-y-auto rounded-lg p-3"
          >
            <base-btn
              v-for="(item, index) in arrayList"
              :key="index"
              class="mb-2 flex items-center rounded-lg"
              large
              :class="{
                'hover-btn': hoveredButton && currentTitle === item.title,
                'text-primary': !hoveredButton || currentTitle != item.title,
              }"
              block
              :to="item.url ?? `/products?category=${item.id}`"
              elevation="0"
              @mouseenter="
                (setCategory(item.children), (currentTitle = item.title))
              "
            >
              <div class="ml-auto flex">
                <base-img
                  contain
                  :src="item?.icon"
                  height="20px"
                  width="25px"
                  :color="
                    currentTitle == item.title ? 'black' : 'var(--primary)'
                  "
                  class="ml-1"
                />
                <small
                  class="text-14"
                  :class="
                    currentTitle == item.title ? 'text-primary' : 'black-text'
                  "
                >
                  {{ item.title }}
                </small>
              </div>
            </base-btn>
          </div>

          <div
            v-if="currentCategory && currentCategory.length > 0"
            class="category-container relative mr-2 flex flex-1 flex-col flex-wrap overflow-x-auto"
          >
            <v-list-item-group
              v-for="(item, index) in currentCategory"
              :key="index"
              class="mb-3 p-0"
              @mouseleave="clearCategory()"
            >
              <v-list-item-title
                class="mx-2 flex items-center justify-start"
                @mouseover="hoverParent = item.title"
                @mouseleave="hoverParent = null"
                @click="hoveredButton = false"
              >
                <nuxt-link :to="item.url ?? `/products?category=${item.id}`">
                  <template v-if="item.isParent">
                    <b class="mx-2 cursor-pointer text-14 text-primary">
                      {{ item.title }}
                    </b>
                    <nuxt-icon size="16" class="ml-1">
                      mdi-chevron-left
                    </nuxt-icon>
                  </template>
                  <span v-else class="black-text mx-2 cursor-pointer text-12">
                    {{ item.title }}
                  </span>
                </nuxt-link>
              </v-list-item-title>
            </v-list-item-group>
          </div>
        </v-card-text>
      </v-card>
    </v-slide-y-transition>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * item  menu
       */
      itemMenu: {
        type: Array,
        default: null,
      },

      /**items for categories  */
      categories: {
        type: Array,
        default: () => [],
      },

      /**
       * skelete loader for element
       */
      loadingHeader: {
        type: Boolean,
        default: false,
      },
    },

    data() {
      return {
        hoveredButton: null,
        currentTitle: "ویاناسیستم",
        hoverParent: "",
        currentCategory: null,
      };
    },

    methods: {
      setCategory(category) {
        this.currentCategory = category?.reduce(
          (arr, current) => [
            ...arr,
            { ...current, isParent: true },
            ...current.children,
          ],
          [],
        );
      },

      clearCategory() {
        this.currentCategory = null;
      },

      setInitialCategory(items) {
        if (items && items.length > 0) this.setCategory(items[0].children);
      },

      onMouseEnter(menuItem) {
        this.hoveredButton = menuItem?.title;
        this.arrayList = menuItem?.children;

        if (menuItem?.children) this.setInitialCategory(menuItem?.children);
      },
    },
  };
</script>

<style scoped lang="scss">
  .hover-btn {
    background-color: var(--tertiary) !important;
    color: white;
  }

  .container-card {
    position: absolute;
    top: 50px;
    left: 0;
    max-width: 1200px;
    width: 100%;
    height: 70vh;
    z-index: 100;
  }

  .category-container {
    background: linear-gradient(var(--primary), var(--navy-blue)) !important;
    height: 68vh;
  }
</style>

<style lang="scss">
  .mega-menu .base-btn--active.active-btn-bg:not(:hover)::before {
    background-color: transparent;
  }
</style>
