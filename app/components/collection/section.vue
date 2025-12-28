<template>
  <div>
    <section class="gi-service-section py-[40px] max-[767px]:py-[30px]">
      <div
        class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
      >
        <div class="mb-[-12px] mt-[-12px] flex w-full flex-wrap">
          <div
            v-for="(item, index) in services"
            :key="index"
            class="wow fadeInUp w-full p-[12px] min-[576px]:w-[50%] min-[992px]:w-[25%]"
          >
            <div
              class="gi-ser-inner ease flex h-full flex-col items-center justify-center border-[1px] border-solid border-[#eee] bg-[#fff] p-[20px] text-center transition-all delay-[0s] duration-[0.3s] max-[991px]:p-[24px]"
            >
              <div class="gi-service-image mb-[15px]">
                <nuxt-icon :name="item?.iconName" :class="item?.iconClass" />
              </div>
              <div class="gi-service-desc">
                <h3
                  class="font-Poppins mb-[10px] text-[18px] font-medium leading-[1.2] tracking-[0.6px] text-[#4b5966] max-[575px]:text-[16px]"
                >
                  {{ item.title }}
                </h3>
                <p
                  class="m-[0] text-[14px] leading-[1.5] tracking-[0.5px] text-[#777]"
                >
                  {{ item.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  const services = [
    {
      title: "ارسال رایگان",
      desc: "ارسال رایگان به سراسر کشور  برای خرید ها بالای یک میلیون تومان",
      iconName: "mdi:truck-check-outline",
      iconClass: "text-[40px] text-primary leading-[0]",
    },
    {
      title: "پشتیبانی 24 ساعته",
      iconName: "mdi:hand-heart-outline",
      iconClass: "text-[40px] text-primary leading-[0]",
      desc: "24 ساعت روز و 7 روز هفته با ما در ارتباط باشید",
    },
    {
      title: "30 روز ضمانت بازگشت",
      iconName: "mdi:cloud-percent-outline",
      iconClass: "text-[40px] text-primary leading-[0]",
      desc: "به سادگی تا 30 روز مهلت مرجوعی کالا دارید",
    },
    {
      title: "پرداخت امن",
      iconName: "mdi:currency-usd-circle-outline",
      iconClass: "text-[40px] text-primary leading-[0]",
      desc: "24 ساعت روز و 7 روز هفته با ما در ارتباط باشید",
    },
  ];
</script>
