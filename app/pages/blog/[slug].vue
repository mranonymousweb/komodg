<template>
  <div class="home-page">
    <base-row no-gutters class="background p-4 md:p-[40px] lg:p-[64px]">
      <base-col cols="12" class="mb-2">
        <base-breadcrumb :breadcrumbs="breadcrumbs" />
      </base-col>
      <base-col lg="3" md="4" cols="12" class="z-bg order-2 md:order-1">
        <div v-if="$display.mdAndUp" class="relative w-full">
          <input
            v-model="search"
            type="text"
            placeholder="جستجو"
            class="ordered input w-full rounded-[16px] border-none text-16 !outline-none"
            @keyup.enter="searchPost"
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
              @click="searchPost"
            >
              <nuxt-icon name="mdi:magnify" class="text-primary" size="24" />
            </base-btn>
          </div>
        </div>
        <div>
          <div class="md:mt-6">
            <base-skeleton v-if="loadingPost" width="100%" height="300px" />
            <div
              v-else
              class="relative w-full rounded-[16px] bg-white p-4 lg:p-10 lg:pb-4"
            >
              <div
                class="absolute left-6 right-6 top-0 h-2 rounded-b-lg bg-primary"
              />

              <h2 class="my-4 text-20 font-bold lg:mb-4">مقالات مرتبط</h2>
              <ul class="space-y-2">
                <li v-for="(item, index) in relatedPosts" :key="index">
                  <nuxt-link :to="`/blog/${item?.slug}`">
                    <div
                      class="text-gray m-0 flex content-center border-t border-gray-300 p-0 pb-1 pt-3 text-16"
                      :class="{
                        'border-t-0': index === 0,
                      }"
                    >
                      <div>
                        <base-img
                          width="58px"
                          cover
                          height="50px"
                          :src="item?.image"
                        />
                      </div>
                      <p class="mx-2 my-auto text-15 font-bold text-dark-gray">
                        {{ item?.title }}
                      </p>
                    </div>
                  </nuxt-link>
                </li>
              </ul>
              <div class="text-center">
                <base-btn
                  :ripple="false"
                  to="/blog"
                  variant="text"
                  class="text-14"
                >
                  مشاهده همه
                </base-btn>
              </div>
            </div>
          </div>
          <div class="my-6">
            <base-img cover src="/img/vianaBlog.png" fillContent>
              <div class="flex h-full items-center justify-center">
                <p class="text-20 font-bold text-white">
                  خدمات طراحی سایت ویانا
                </p>
              </div>
            </base-img>
          </div>
          <div class="mb-6">
            <base-skeleton v-if="loadingPost" width="100%" height="300px" />
            <div
              v-else
              class="relative w-full rounded-[16px] bg-white p-4 lg:p-10"
            >
              <div
                class="absolute left-6 right-6 top-0 h-2 rounded-b-lg bg-primary"
              />
              <h2 class="mb-4 text-20 font-bold">پربازدیدترین ها</h2>
              <ul class="space-y-2">
                <li v-for="(item, index) in popular" :key="index">
                  <nuxt-link :to="`/blog/${item?.slug}`">
                    <div
                      class="text-gray m-0 flex content-center border-t border-gray-300 p-0 pb-1 pt-3 text-16"
                      :class="{
                        'border-t-0': index === 0,
                      }"
                    >
                      <div>
                        <base-img
                          width="58px"
                          cover
                          height="50px"
                          :src="item?.image"
                        />
                      </div>
                      <p class="mx-2 my-auto text-15 font-bold text-dark-gray">
                        {{ item?.title }}
                      </p>
                    </div>
                  </nuxt-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <template v-if="$display.mdAndUp">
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
        </template>
      </base-col>

      <base-col lg="9" md="8" cols="12" class="z-bg order-1 md:order-2 md:pr-6">
        <div v-if="!$display.mdAndUp" class="relative mb-6 mt-2 w-full">
          <input
            v-model="search"
            type="text"
            placeholder="جستجو"
            class="ordered input w-full rounded-[16px] border-none text-16"
            @keyup.enter="searchPost"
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
              @click="searchPost"
            >
              <nuxt-icon name="mdi:magnify" class="text-primary" size="24" />
            </base-btn>
          </div>
        </div>
        <base-row no-gutters class="rounded-21 bg-white md:p-10">
          <base-col cols="12">
            <base-skeleton
              v-if="loadingPost"
              :aspect-ratio="16 / 9"
              class="rounded-21"
            />
            <base-img
              v-else
              :aspect-ratio="16 / 9"
              width="100%"
              cover
              fillContent
              class="rounded-21"
              :src="post.image || 'img/blogImage.svg'"
            >
              <div class="flex h-full items-end justify-between p-2 sm:p-4">
                <div
                  class="glass flex rounded-12 bg-gradient-to-r from-dark-gray/30 to-dark-gray/70 px-2 py-2 shadow-none sm:px-4 sm:py-2.5"
                >
                  <div
                    v-for="(detail, index) in blogDetails"
                    :key="index"
                    class="flex items-center"
                    :class="{ 'ml-4': index < blogDetails.length - 1 }"
                  >
                    <nuxt-icon
                      :name="detail.icon"
                      class="ml-1 text-white"
                      :size="$display.mdAndUp ? '20' : '12'"
                    />
                    <span class="text-12 text-white md:text-16">
                      {{ detail.title }}
                    </span>
                  </div>
                </div>
                <div
                  class="glass flex cursor-pointer rounded-12 bg-gradient-to-r from-dark-gray/30 to-dark-gray/70 px-2 py-2 shadow-none sm:px-4 sm:py-2.5"
                  @click="sharePost"
                >
                  <nuxt-icon
                    name="mdi:share-variant-outline"
                    class="ml-2 text-white"
                    size="20"
                  />
                  <span class="text-12 text-white md:text-16">
                    اشتراک‌ گذاری
                  </span>
                </div>
              </div>
            </base-img>
          </base-col>
          <base-col cols="12" class="p-4 md:mt-[60px] md:p-0">
            <base-skeleton v-if="loadingPost" width="100%" height="20px" />

            <h4
              v-else
              class="text-16 font-semibold text-dark-gray md:text-30 lg:text-32"
            >
              {{ post.title }}
            </h4>
            <div v-if="loadingPost">
              <base-skeleton width="100%" class="my-6" height="50px" />
              <base-skeleton width="100%" class="my-6" height="50px" />
              <base-skeleton width="100%" class="my-6" height="50px" />
              <base-skeleton width="100%" class="my-6" height="50px" />
            </div>
            <div
              v-else
              class="leading-60 html-styles my-6 text-14 text-dark-gray md:text-16"
              v-html="post.desc"
            />
          </base-col>
          <base-col cols="12" class="flex flex-wrap p-4 md:p-0">
            <template v-if="loadingPost">
              <base-skeleton
                v-for="(item, index) in 5"
                :key="index"
                width="10%"
                class="mb-2 ml-3"
                height="20px"
              />
            </template>
            <!-- tags -->
            <product-tags :tags="post.tags" urlPrefix="blog/categories" />
            <!-- <template v-else>
              <div
                v-for="(item, index) in post.tags"
                :key="index"
                class="ml-3 mb-2"
              >
                <nuxt-link
                  :to="`/blog/categories?tag=${item?.slug}`"
                  class="no-underline"
                >
                  <base-chip
                    class="text-white bg-primary border-none rounded-8 h-[34px] text-12"
                    size="lg"
                  >
                    # {{ item?.name }}
                  </base-chip>
                </nuxt-link>
              </div>
            </template> -->
          </base-col>
        </base-row>
        <elements-text-box-item-6
          :title="post.author?.full_name"
          :image="post.author?.image"
          :desc="post.author?.desc"
          :loading="loadingPost"
          class="z-bg md:my-[59px]"
        />
      </base-col>
    </base-row>
    <common-advice-form
      :title="settingStore.settings?.setting_home_page_advice_form_title"
      :desc="settingStore.settings?.setting_home_page_advice_form_desc"
      class="background z-bg px-4 pt-12 md:px-16 md:pt-20"
      consultSlug="/blog"
    />
    <common-share />
  </div>
</template>

<script setup>
  import { usePostApi } from "@/composables/models/post/api";
  import Constants from "@/constants/global-constants";
  import { useGlobalStore } from "@/stores/global";
  import { useSettingStore } from "@/stores/setting";

  const store = useGlobalStore();
  const settingStore = useSettingStore();

  const {
    getPost,
    post,
    getRelatedPost,
    relatedPosts,
    getPopularPost,
    loadingPost,
    popular,
    increaseView,
  } = usePostApi();

  const route = useRoute();

  const breadcrumbs = computed(() => [
    {
      title: "خانه",
      to: "/",
    },
    {
      title: "مقالات",
      to: "/blog/categories",
    },
    ...(post.value?.breadcrumbs?.map((item) => ({
      title: item.title,
      to: `${item.url || ""}`,
    })) || []),
  ]);

  useHead(() => ({
    title: post.value?.meta_title,
  }));

  useSeoMeta({
    title: () => post.value?.meta_title,
    description: () => post.value?.meta_desc,
    keywords: () => post.value?.meta_keywords?.join(", "),
    ogTitle: () => post.value?.meta_title,
    ogDescription: () => post.value?.meta_desc,
    ogImage: () => post.value?.image ?? "/img/blogImage.svg",
    ogType: "article",
    twitterCard: "summary_large_image",
    twitterTitle: () => post.value?.meta_title,
    twitterDescription: () => post.value?.meta_desc,
    twitterImage: () => post.value?.image ?? "/img/blogImage.svg",
    articlePublishedTime: () => post.value?.created_at,
  });

  useSchemaOrg(() => [
    defineArticle({
      "@type": "Article",
      headline: post.value?.title,
      description: post.value?.meta_desc || post.value?.desc?.substring(0, 160),
      datePublished: post.value?.created_at,
      author: {
        "@type": "Person",
        name: post.value?.author?.full_name,
        url: `${Constants.WEBSITE_URL}/about-us`, // Update with actual author page URL if available
      },
      image: post.value?.image,
      publisher: {
        "@type": "Organization",
        name: Constants.WEBSITE_TITLE,
        logo: {
          "@type": "ImageObject",
          url: `${Constants.WEBSITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${Constants.WEBSITE_URL}${route.path}`,
      },
    }),
    defineBreadcrumb({
      itemListElement: breadcrumbs.value?.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        item: item.to,
      })),
    }),
  ]);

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

  const blogDetails = computed(() => {
    return [
      {
        icon: "mdi:alarm",
        title: `${post.value.time_to_read} دقیقه`,
        class: "flex items-center gap-2",
      },
      {
        icon: "mdi:calendar-month-outline",
        title: post.value?.created_at
          ? formatDatetime(post.value?.created_at, " DD / jMM / YYYY ")
          : "",
        class: "flex items-center",
      },
    ];
  });

  const search = ref("");

  const sharePost = () => {
    store.setShareMetaData({
      text: "",
      url: "",
      visible: true,
    });
  };

  const searchPost = () => {
    if (search.value.trim()) {
      const query = { postTitle: search.value };
      navigateTo({ path: "/blog", query });
    }
  };

  watch(
    () => route.hash,
    () => {
      scrollToElementById(route.hash);
    },
  );

  getRelatedPost(route.params.slug);
  getPopularPost();

  getPost(route.params.slug);

  onMounted(() => {
    increaseView(route.params.slug);
    scrollToElementById(route.hash);
  });
</script>
