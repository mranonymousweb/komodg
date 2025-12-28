<template>
  <div>
    <section
      class="gi-blog-section wow fadeInUp py-[40px] max-[767px]:py-[30px]"
    >
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="mb-[-24px] flex w-full flex-wrap">
          <div
            class="section-title z-[5] mb-[20px] flex w-full justify-between px-[12px] pb-[20px] max-[575px]:flex-col"
          >
            <div class="section-detail">
              <h2
                class="gi-title font-manrope relative mb-[0] inline p-[0] text-[25px] font-semibold capitalize leading-[1] text-[#4b5966] max-[991px]:text-[24px] max-[767px]:text-[22px] max-[575px]:text-[20px]"
              >
                آخرین <span class="text-primary">بلاگ ها</span>
              </h2>
              <p
                class="mt-[10px] max-w-[400px] text-[14px] leading-[18px] text-[#777]"
              >
                ما هر روز به جذاب ترین عناوین و موضوعات سال می پردازیم.
              </p>
            </div>
            <span class="title-link flex-end flex max-[575px]:mt-[15px]">
              <a
                href="blog-left-sidebar.html"
                class="flex items-center text-[#777] max-[575px]:text-[14px]"
              >
                همه بلاگ ها
                <i
                  class="fi-rr-angle-double-small-right ml-[10px] h-[18px] text-[#777] transition-all duration-[0.3s] ease-in-out"
              /></a>
            </span>
          </div>
          <base-swiper
            :sizes="sizes"
            :items="blogs"
            :spaceBetween="16"
            :hasPagination="$display.smAndDown"
            :autoPlayDelay="5000"
          >
            <template #default="{ item }">
              <elements-image-box-item-32
                :title="item.title"
                :src="item.src"
                :day="item.day"
                :month="item.month"
              />
            </template>
          </base-swiper>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  const sizes = {
    xs: "1",
    sm: "1",
    md: "3",
    lg: "4",
    xl: "5",
    "2xl": "5",
  };

  const blogs = [
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
    {
      src: "/tmp/blog/9.jpg",
      day: "30",
      month: "ژانویه",
      title: "Marketing Guide: 5 Steps to Success to way.",
    },
  ];
</script>
