<template>
  <div class="home-page">
    <base-row no-gutters class="background p-4 md:p-[40px] lg:p-[64px]">
      <base-col v-if="$display.mdAndUp" md="3" cols="4">
        <div class="relative mt-2 w-full">
          <input
            v-model="search"
            type="text"
            placeholder="جستجو"
            class="ordered input w-full rounded-[16px] !border-none text-16 !outline-none"
          />
          <div
            class="pointer-events-none absolute inset-y-0 left-0 top-1/2 flex h-fit -translate-y-1/2 items-center pl-3"
          >
            <base-btn
              variant="text"
              circle
              size="sm"
              :loading="loadingPost"
              class="!m-0 !p-0"
            >
              <nuxt-icon name="mdi:magnify" class="text-primary" size="24" />
            </base-btn>
          </div>
        </div>
        <div>
          <div class="my-4">
            <base-skeleton
              v-if="loadingCategory || loadingPost"
              width="100%"
              height="300px"
            />

            <div v-else class="w-full rounded-[16px] bg-white p-10">
              <h2 class="mb-4 text-20 font-bold">دسته‌بندی‌ها</h2>

              <ul class="space-y-2">
                <li v-for="(item, index) in categories" :key="index">
                  <p
                    class="text-gray m-0 block cursor-pointer border-t border-gray-300 p-0 pb-1 pt-3 text-16"
                    :class="{
                      'border-t-0': index === 0,
                      'text-16 font-bold text-primary':
                        selectedCategory.title == item.title,
                    }"
                    @click="selectCategory(item)"
                  >
                    {{ item?.title }}
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div class="my-6">
            <base-skeleton v-if="loadingPost" width="100%" height="300px" />
            <div v-else class="w-full rounded-[16px] bg-white p-4 lg:p-10">
              <h2 class="mb-4 text-20 font-bold">پربازدیدترین ها</h2>
              <ul class="space-y-2">
                <li v-for="(item, index) in popular" :key="index">
                  <nuxt-link :to="`/blog/${item.slug}`">
                    <div
                      class="text-gray m-0 flex content-center border-t border-gray-300 p-0 pb-1 pt-3 text-16 md:flex-col md:justify-center md:text-center lg:flex-row lg:justify-start lg:text-right"
                      :class="{
                        'border-t-0': index === 0,
                      }"
                      @click="selectToBlog(index)"
                    >
                      <div>
                        <base-img
                          width="58px"
                          cover
                          height="50px"
                          class="mx-auto"
                          :src="item?.image"
                        />
                      </div>
                      <p
                        class="mx-2 my-auto text-15 font-bold text-black md:mt-2 lg:mt-0"
                      >
                        {{ item.title }}
                      </p>
                    </div>
                  </nuxt-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <elements-buttons-item-2
          v-for="(item, index) in social"
          :key="index"
          :type="item.type"
          title="Viana.system"
          :icon-size="21"
          :img="item?.image"
          class="mb-3"
          :gradient="item.gradient"
          :link="item.link"
        />
      </base-col>

      <base-col md="9" cols="12" class="pt-2 md:pr-6">
        <div v-if="!$display.mdAndUp">
          <div class="relative mb-6 mt-2 w-full">
            <input
              v-model="search"
              type="text"
              placeholder="جستجو"
              class="ordered input w-full rounded-[16px] border-none text-16 !outline-none"
            />
            <div
              class="pointer-events-none absolute inset-y-0 left-0 top-1/2 flex h-fit -translate-y-1/2 items-center pl-3"
            >
              <nuxt-icon name="mdi:magnify" class="text-primary" size="24" />
            </div>
          </div>
          <base-row no-gutters>
            <base-col cols="6" class="pl-4">
              <elements-menu-item-10
                v-model="selectedFilter"
                :loading="loadingCategory || loadingPost"
                :items="filter"
                itemKey="value"
                @change="getItems"
              />
            </base-col>
            <base-col cols="6">
              <elements-menu-item-10
                v-model="selectedCategory"
                title="انتخاب کنید"
                :items="categories"
                itemKey="title"
                :loading="loadingCategory || loadingPost"
              />
            </base-col>
          </base-row>
        </div>

        <elements-filter-item-2
          v-if="$display.mdAndUp"
          v-model="selectedFilter"
          :loading="loadingPost"
          :items="filter"
          @change="getItems"
        />

        <base-grid v-if="loadingPost" cols="1" sm="2" lg="3" class="mt-4">
          <elements-box-item-13
            v-for="(item, index) in 15"
            :key="index + loadingPost"
            loading
          />
        </base-grid>
        <base-grid v-else-if="posts.length" cols="1" sm="2" lg="3" class="mt-4">
          <nuxt-link
            v-for="(item, index) in posts"
            :key="item.id ?? index"
            :to="`/blog/${item?.slug}`"
          >
            <elements-box-item-13
              :img="item?.image"
              :categories="item?.categories"
              :title="item.title"
              :desc="item.desc"
              :profileImg="item.author?.default_avatar"
              :fullName="item.author?.full_name"
              :readingTime="item.time_to_read"
              :date="item.created_at"
            />
          </nuxt-link>
        </base-grid>
        <base-no-item v-else-if="!posts.length" class="mt-10" />
      </base-col>

      <base-pagination
        :modelValue="postsPage"
        :totalPages="postsPagesLength"
        class="mx-auto mt-6"
        @update:modelValue="getPosts"
      />
    </base-row>
  </div>
</template>

<script setup>
  import { useCategoryApi } from "@/composables/models/category/api";
  import { usePostApi } from "@/composables/models/post/api";

  const route = useRoute();
  const router = useRouter();

  const {
    popular,

    posts,
    getPosts,
    loadingPost,
    postsPage,
    postsPagesLength,
    getPopularPost,
  } = usePostApi();

  const { getCategoryType, categories, loadingCategory } = useCategoryApi();
  // Categories data

  const search = ref(route.query.postTitle || "");

  const social = [
    {
      type: "instagram",
      image: "base:instagram",
      gradient:
        "bg-gradient-to-r from-purple-600 via-red-500 to-orange-400 hover:from-purple-700 hover:via-red-600 hover:to-orange-500",
      link: "https://www.instagram.com/viana.system",
    },
    {
      type: "telegram",
      image: "base:telegram",
      gradient:
        "bg-gradient-to-r from-sky-400 to-sky-500 hover:from-blue-500 hover:to-blue-600",
      link: "https://t.me/vianasupportweb",
    },
    {
      type: "linkedin",
      image: "base:linkedin",
      gradient:
        "bg-gradient-to-r from-blue-500 to-blue-900 hover:from-blue-600 hover:to-blue-800",
      link: "https://www.linkedin.com/company/viana-system",
    },
    {
      type: "facebook",
      image: "base:facebook",
      gradient:
        "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800",
      link: "https://www.facebook.com/vianasystem",
    },
    {
      type: "youtube",
      image: "base:youtube",
      gradient:
        "bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800",
      link: "https://www.youtube.com/@vianasystem",
    },
  ];

  const filter = [
    { title: "جدیدترین ها", value: "latest" },
    { title: "پربازدید ترین ها", value: "popular" },
    { title: "قدیمی ترین ها", value: "oldest" },
  ];

  const selectedFilter = ref({ title: "جدیدترین ها", value: "latest" });

  const selectedCategory = ref({
    title: "",
    url: route.params.categories
      ? `/${
          Array.isArray(route.params.categories)
            ? route.params.categories?.join?.("/")
            : route.params.categories
        }`
      : "",
  });

  let timer;

  watch(
    () => search.value,
    () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        getItems();
      }, 2000);
    },
  );

  watch(selectedFilter, () => {
    getItems();
  });

  watch(selectedCategory, () => {
    // selectedCat.value = selectedCategory;
    getItems();
  });

  const selectCategory = (item) => {
    if (!item.url) return;

    selectedCategory.value = item;
    router.push({
      params: {
        categories: item.url.slice(1),
      },
    });
  };

  const getItems = () => {
    getPosts(
      undefined,
      queryPrepare({
        categoryUrl: selectedCategory.value?.url
          ? selectedCategory.value?.url
          : undefined,
        postTitle: search.value ? search.value : undefined,
        sortType: selectedFilter.value.value,
        tags: route.query.tag ? JSON.stringify([route.query.tag]) : undefined,
      }),
    );
  };

  getPopularPost();
  getCategoryType("post");

  getItems();
</script>
