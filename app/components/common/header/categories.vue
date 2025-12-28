<template>
  <div class="gi-category-icon-block static py-[5px]">
    <div class="gi-category-menu relative">
      <div
        class="gi-category-toggle flex min-h-[46px] cursor-pointer items-center rounded-6 px-[15px] text-dark-gray max-[991px]:border-[0]"
      >
        <nuxt-icon
          name="mdi-chevron-down"
          class="absolute right-[15px] text-center text-[18px] uppercase leading-[0] max-[1199px]:hidden"
        />
        <span class="text me-[10px] pr-5 text-[15px] font-medium">
          دسته‌ها
        </span>
      </div>
    </div>
    <div
      class="gi-cat-dropdown invisible absolute right-[0] z-[-15] mt-[15px] min-w-[600px] border-[1px] border-solid border-[#eee] bg-[#fff] p-[15px] opacity-[0] transition-all duration-[0.3s] ease-in-out"
    >
      <div class="gi-cat-block">
        <div class="gi-cat-tab flex">
          <ul
            id="myTab"
            class="nav-tabs ms-[16px] min-w-[200px] flex-col justify-center p-2"
          >
            <li
              v-for="(item, index) in menuItems"
              :key="index"
              class="mb-[10px] flex cursor-pointer items-center rounded-6 border-[1px] border-solid border-[#eee] bg-[#fff] px-[15px] py-2 text-left text-[13px] font-medium capitalize text-[#4b5966] transition-all duration-[0.3s] ease-in-out"
              :class="selectedCategory?.title == item?.title ? 'active' : ''"
              @click="selectCategory(item)"
            >
              <base-img
                :src="item.icon"
                width="30px"
                aspectRatio="2/3"
                height="30px"
                class="ms-[10px] pl-5"
              />
              <span class="pr-3">
                {{ item.title }}
              </span>
            </li>
          </ul>
          <div
            v-if="selectedCategories.length ? 'block' : 'tab-content'"
            class="w-full transition-all"
          >
            <div class="tab-pane">
              <div class="tab-list flex w-full flex-wrap">
                <div class="grow-[1] px-[12px]">
                  <base-row class="min-w-[500px]">
                    <base-col
                      v-for="(category, _index) in selectedCategory?.children ||
                      []"
                      :key="_index"
                      cols="4"
                    >
                      <nuxt-link
                        :to="category?.url || '#'"
                        @click="vModel = false"
                      >
                        <h6
                          class="gi-col-title mb-[10px] !line-clamp-1 block h-[25px] border-b-[1px] border-solid border-[#eee] pb-1 text-[15px] font-medium text-[#5caf90]"
                        >
                          {{ category.title }}
                        </h6>
                      </nuxt-link>
                      <ul class="cat-list">
                        <li>
                          <nuxt-link
                            v-for="(link, i) in category?.children"
                            :key="i"
                            :to="link?.url || '#'"
                            class="block flex h-auto cursor-pointer border-[0] pb-2 text-[13px] font-normal text-[#777] hover:text-[#5caf90]"
                            @click="vModel = false"
                          >
                            {{ link.title }}
                          </nuxt-link>
                        </li>
                      </ul>
                    </base-col>
                  </base-row>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    menuItems: {
      default: () => ({}),
      type: Object,
    },
  });

  const selectedCategory = ref(null);
  const selectedCategories = ref([]);

  const selectCategory = (item) => {
    selectedCategory.value = item;
  };

  watch(
    () => props.menuItems,
    () => {
      if (selectedCategory.value) return;

      selectCategory(props.menuItems[0]);
    },
    { immediate: true },
  );
</script>
