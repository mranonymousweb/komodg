<template>
  <div>
    <section class="gi-about py-[40px] max-[767px]:py-[30px]">
      <elements-image-box-item-36
        :loading="0"
        title="درباره ما"
        desc="ما اینجا هستیم تا بهترین محصولات را برای شما ارائه دهیم. خانه های شما را با بهترین لوازم ضروری غنی می کنیم."
      />
    </section>
    <section class="gi-service-section py-[40px] max-[767px]:py-[30px]">
      <div
        class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <elements-title-box-item-11
          title="خدمات ما"
          desc="ما اینجا هستیم تا بهترین محصولات را برای شما ارائه دهیم. خانه های شما را با بهترین لوازم ضروری غنی می کنیم."
        />
        <div class="my-[-12px] flex flex-wrap">
          <div v-if="0" class="flex w-full flex-wrap gap-3">
            <base-skeleton
              v-for="i in 4"
              :key="i"
              width="100%"
              height="200px"
              class="mb-3 !rounded-12"
            />
          </div>
          <div v-else-if="1" class="flex flex-col sm:flex-row sm:flex-wrap">
            <elements-image-box-item-37
              v-for="(item, index) in services"
              :key="`${item}[${index}]`"
              :title="item?.title"
              :subTitle="item?.subTitle"
              :img="item?.img"
            />
          </div>
          <base-no-item v-else />
        </div>
      </div>
    </section>
    <section class="gi-team-sectio py-[40px] max-[767px]:py-[30px]">
      <div class="relative">
        <elements-title-box-item-11
          title="درباره تیم"
          desc="آشنایی با تیم فروشگاه سعیدی"
        />
        <div class="gi-team owl-carousel px-[12px]">
          <div v-if="0" class="flex w-full gap-3">
            <base-skeleton
              v-for="i in 4"
              :key="i"
              width="100%"
              height="200px"
              class="mb-3 !rounded-12"
            />
          </div>
          <base-swiper
            v-else-if="1"
            :autoPlayDelay="3000"
            :sizes="sizes"
            :items="Array(10)"
            class="gi-team owl-carousel"
          >
            <template #default="">
              <elements-image-box-item-38
                img="/tmp/user/2.jpg"
                title="فروشگاه سعیدی"
                subTitle="مدیر"
                twitterLink="https://twitter.com/"
                instaLink="https://www.facebook.com/"
                linkedInLink="https://www.linkedin.com/"
              />
            </template>
          </base-swiper>
        </div>
      </div>
    </section>
    <section class="gi-facts-section py-[40px] max-[767px]:py-[30px]">
      <div
        class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div
          class="my-[-12px] flex w-full flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:flex-nowrap"
        >
          <elements-text-box-item-17
            v-for="i in 4"
            :key="i"
            title="+30هزار"
            subTitle="محصول"
            desc="برخلاف تصور رایج، Lorem یک متن تصادفی ساده نیست."
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// props/emits /////

  ///// refs /////
  const services = [
    {
      title: "ارسال رایگان",
      subTitle:
        "ارسال رایگان برای تمام سفارش های ایالات متحده یا سفارش های بالای 20 دلار.",
    },
    {
      title: "پشتیبانی 24x7",
      subTitle: "24 ساعت شبانه روز و 7 روز هفته با ما تماس بگیرید",
    },
    {
      title: "30 روز بازگشت",
      subTitle: "به سادگی آن را ظرف 30 روز برای تعویض برگردانید",
    },
    {
      title: "پرداخت امن",
      subTitle: "24 ساعت شبانه روز و 7 روز هفته با ما تماس بگیرید",
    },
  ];

  const sizes = {
    xs: "1",
    sm: "1",
    md: "2",
    lg: "3",
    xl: "4",
    "2xl": "5",
  };

  ///// composables/stores /////

  ///// computed /////

  ///// watchers /////

  ///// functions /////

  ///// lifecycle /////
</script>
