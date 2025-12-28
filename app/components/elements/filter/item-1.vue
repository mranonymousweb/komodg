<template>
  <v-card
    elevation="0"
    class="rounded-lg px-0"
    color="var(--light-blue)"
    width="100%"
  >
    <v-card-text class="border-tab rounded-lg px-1 py-2 sm:px-2">
      <base-row no-gutters class="justify-space-between items-center">
        <base-col lg="6" md="8" sm="10" cols="6">
          <base-row no-gutters class="items-center">
            <base-col sm="3" cols="12" class="sm:none flex justify-start">
              <v-menu
                v-model="showChevron"
                duration="100s"
                nudge-bottom="10px"
                offset-y
                transition="scroll-y-transition "
                class="filter-menu rounded-lg"
              >
                <template #activator="{ attrs }">
                  <div v-if="loading" class="expand"
                    ><v-skeleton-loader type="text" width="100%" />
                  </div>

                  <base-btn
                    v-else
                    block
                    text
                    v-bind="attrs"
                    elevation="0"
                    small
                    :ripple="false"
                    class="button px-1 text-right"
                  >
                    <nuxt-icon size="15"> {{ iconTitle }} </nuxt-icon>
                    <p class="text-10 sm:text-12"> {{ title }}:</p>
                    <p class="black-text mx-1 text-10 sm:text-12">
                      {{ activeItem }}
                    </p>
                    <div class="items-center text-center">
                      <nuxt-icon v-if="showChevron" color="primary" size="15">
                        mdi-chevron-up
                      </nuxt-icon>
                      <nuxt-icon v-else color="primary" size="15">
                        mdi-chevron-down
                      </nuxt-icon>
                    </div>
                  </base-btn>
                </template>
                <v-list class="sm:none block rounded-lg">
                  <v-list-item
                    v-for="(item, index) in filters"
                    :key="index"
                    @click="selectAttribute(item.title, index)"
                  >
                    <v-list-item-title class="cursor-pointer rounded-lg">
                      <p
                        :class="
                          selectAtt === index ? 'active-button' : 'black-text'
                        "
                      >
                        {{ item?.title }}
                      </p>
                    </v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </base-col>
            <template v-if="loading">
              <base-col
                v-for="(item, index) in 4"
                :key="index"
                cols="2"
                class="hidden text-center sm:flex"
              >
                <v-skeleton-loader type="text" width="100px" /> </base-col
            ></template>
            <template v-else
              ><base-col
                v-for="(item, index) in filters"
                :key="index"
                cols="2"
                class="hidden px-0 text-center sm:flex"
              >
                <base-btn
                  block
                  text
                  elevation="0"
                  small
                  :ripple="false"
                  class="button mx-0 px-0 text-12"
                  @click="selectAttribute(item.title, index)"
                >
                  <p
                    :class="
                      selectAtt === index
                        ? 'active-button font-bold'
                        : 'black-text'
                    "
                  >
                    {{ item.title }}
                  </p>
                </base-btn>
              </base-col>
            </template>
          </base-row>
        </base-col>
        <base-col
          sm="2"
          cols="4"
          class="flex items-center justify-end px-2 text-left"
        >
          <v-skeleton-loader v-if="isLoading" type="text" width="50%" />
          <p v-else class="black-text text-10 sm:mx-5 sm:text-12">
            {{ count }} محصول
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
       * the title of the filter
       */
      title: {
        type: String,
        default: "مرتب سازی",
      },

      /**
       *the icon  of the title filter
       */
      iconTitle: {
        type: String,
        default: "mdi-layers-outline",
      },

      /**
       *  the count  of the count product filter
       */
      count: {
        type: String,
        default: "0",
      },

      /**
       * skeleton loader filter
       */
      isLoading: {
        type: Boolean,
        default: false,
      },

      /**
       * the Array of the filter
       */
      filters: {
        type: Array,
        default: () => [
          { title: "پرفروش ترین ها" },
          { title: "بیشترین قیمت" },
          { title: "کمترین قیمت" },
          { title: "جدید ترین" },
          { title: "بیشترین تخفیف" },
        ],
      },
    },

    emits: ["attributeSelected"],

    data() {
      return {
        activeItem: this.filters[0].title,
        showChevron: false,
        selected: [2],
        selectAtt: null,
        selectedItem: null,
        loading: false,
      };
    },

    watch: {
      selectAtt(newVal, oldVal) {
        if (newVal !== oldVal) {
          this.selectedItem = newVal;
        }
      },
    },

    methods: {
      toggleColor(index) {
        this.selectAtt = index == this.selectAtt ? -1 : index;
        console.log("this.selectAtt", this.selectAtt);
      },

      changeSpanText(newText, index) {
        this.activeItem = newText;
        this.toggleColor(index);
      },

      toggleChevron() {
        this.showChevron = !this.showChevron;
      },

      selectAttribute(item, index) {
        if (this.selectAtt === index) {
          this.selectAtt = null;
          this.$emit("attributeSelected", index);
        } else {
          this.selectAtt = index;
          this.$emit("attributeSelected", index);
        }
      },
    },
  };
</script>

<style lang="scss">
  .filter-menu .theme--light .v-label {
    margin-top: 1px;
  }

  .filter-menu .v-menu__content {
    margin-left: 5px;
    margin-right: 5px;
  }
</style>

<style scoped lang="scss">
  .active-button {
    color: var(--primary);
  }
  .border-tab {
    border: 1px solid var(--primary);
  }
</style>
