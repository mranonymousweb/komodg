<template>
  <base-row no-gutters class="grow-0 items-center">
    <base-col cols="auto">
      <base-img
        width="45px"
        height="45px"
        contain
        class="my-2 ml-2"
        src="/img/logo.png"
      />
    </base-col>
    <base-col cols="8" class="relative">
      <div class="mega-menu">
        <div v-if="!loadingHeader" class="relative z-10 bg-transparent">
          <div v-if="categories.length">
            <button
              class="btn btn-ghost m-0 p-0 hover:bg-transparent"
              @click="hoveredButton = false"
              @mouseenter="
                onMouseEnter({
                  title: 'دسته بندی',
                  children: categories,
                })
              "
            >
              <i class="mdi mdi-menu text-sm" />
              <span class="mx-1 text-13 font-normal">دسته بندی</span>
            </button>
          </div>

          <div class="flex items-center pl-3">
            <div v-for="(menuItem, index) in itemMenu" :key="index">
              <nuxt-link
                class="btn btn-ghost btn-sm m-0 ml-1 p-0 hover:bg-transparent"
                :to="menuItem?.url || '#'"
                prefetch-on="interaction"
                @click="
                  ((hoveredButton = false), (currentTitle = menuItem?.url))
                "
                @mouseover="onMouseEnter(menuItem)"
              >
                <img
                  v-if="menuItem?.icon"
                  :src="menuItem?.icon"
                  class="object-contain"
                  alt=""
                />
                <span
                  class="mx-1 text-13 font-normal"
                  :class="
                    currentTitle == menuItem?.url
                      ? 'text-primary'
                      : 'text-black'
                  "
                >
                  {{ menuItem?.title }}
                </span>
                <nuxt-icon
                  v-if="menuItem.children.length > 0"
                  name="mdi-chevron-down"
                  class="ml-1 text-base text-black"
                />
              </nuxt-link>
            </div>
          </div>
        </div>

        <div
          v-if="hoveredButton && arrayList && arrayList?.length > 0"
          class="absolute left-0 right-5 top-[50px] z-[100] h-fit max-h-[80vh] w-[765px] max-w-[800px] rounded-2xl bg-white shadow-lg"
          @mouseleave="hoveredButton = false"
        >
          <div class="p-6 pl-1 pr-10">
            <base-row no-gutters>
              <base-col
                v-for="(category, index) in arrayList"
                :key="index"
                cols="4"
                class="p-2 lg:p-4"
              >
                <nuxt-link
                  prefetch-on="interaction"
                  :to="category?.url ?? `/products?category=${category.id}`"
                >
                  <div class="flex items-center text-primary">
                    <div class="my-1 ml-auto flex items-center">
                      <div>
                        <base-img
                          contain
                          :src="category?.icon"
                          width="20px"
                          height="20px"
                          class="ml-1"
                        />
                      </div>

                      <small
                        class="text-14 font-extrabold"
                        :class="
                          currentTitle == category.title
                            ? 'black--text'
                            : 'text-primary'
                        "
                      >
                        {{ category.title }}
                      </small>
                    </div>
                  </div>
                </nuxt-link>

                <div
                  v-if="category && category.children.length > 0"
                  class="relative flex flex-1 flex-col flex-wrap overflow-x-auto"
                >
                  <div
                    v-for="(item, _index) in category.children"
                    :key="_index"
                    class="mt-2 p-0"
                  >
                    <div
                      class="flex items-center justify-start"
                      @mouseover="hoverParent = item.title"
                      @click="hoveredButton = false"
                    >
                      <nuxt-link
                        prefetch-on="interaction"
                        :to="item.url ?? `/products?category=${item.id}`"
                      >
                        <template v-if="item.isParent">
                          <p class="cursor-pointer text-12 text-primary">
                            {{ item.title }}
                          </p>
                          <nuxt-icon name="mdi-chevron-left" class="ml-1" />
                        </template>
                        <span v-else class="black--text cursor-pointer text-12">
                          {{ item.title }}
                        </span>
                      </nuxt-link>
                    </div>
                  </div>
                </div>
              </base-col>
            </base-row>
          </div>
        </div>
      </div>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      itemMenu: {
        type: Array,
        default: null,
      },

      categories: {
        type: Array,
        default: () => [],
      },

      loadingHeader: {
        type: Boolean,
        default: false,
      },
    },

    data() {
      return {
        hoveredButton: null,
        currentTitle: this.$route.path,
        hoverParent: "",
        currentCategory: null,
        arrayList: [],
      };
    },

    methods: {
      onMouseEnter(menuItem) {
        this.hoveredButton = true;
        this.arrayList = menuItem?.children;
      },

      clearCategory() {
        this.currentCategory = null;
      },
    },
  };
</script>

<style scoped lang="scss">
  .hover-btn {
    color: #a680ee;
  }

  .container-card {
    position: absolute;
    top: 50px;
    left: 0;
    right: 20px;
    max-width: 800px;
    width: 100%;
    max-height: 80vh;
    height: fit-content;
    z-index: 100;
  }
</style>

<style lang="scss">
  .mega-menu .base-btn .base-btn--active .base-btn.base-btn--density-default {
    background-color: transparent !important;
  }
</style>
