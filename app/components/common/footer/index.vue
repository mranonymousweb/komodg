<template>
  <footer
    class="bb-footer mt-[40px] border-t-[1px] border-solid border-[#eee] bg-[#fff]"
  >
    <div class="footer-container">
      <div class="footer-top py-[80px] max-[767px]:py-[60px]">
        <div
          class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
        >
          <div class="flex w-full flex-wrap">
            <div
              class="bb-footer-cat wow fadeInUp w-full px-[12px] min-[992px]:w-[25%]"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div class="bb-footer-widget bb-footer-company flex flex-col">
                <img
                  src="/svg/logo.webp"
                  class="bb-footer-logo mb-[30px] max-w-[144px] max-[767px]:max-w-[130px]"
                  alt="footer logo"
                />
                <p
                  class="bb-footer-detail relative mb-[30px] inline-block max-w-[400px] p-[0] text-[14px] font-normal leading-[27px] text-[#777] max-[1199px]:text-[14px]"
                >
                  مارینا مود بزرگترین مارکت از محصولات خوراکی است. مصارف روزانه
                  خود را از شعبات ما تهیه کنید
                </p>
              </div>
            </div>
            <div
              class="bb-footer-toggle bb-footer-info wow fadeInUp w-full flex-grow px-[12px] min-[992px]:w-[16.66%]"
              data-wow-delay="0.2s"
            >
              <common-footer-section
                :footerItems="footerStore?.menus?.['فوتر']?.children"
                :socialItems="
                  footerStore?.menus?.['شبکه‌های اجتماعی']?.children
                "
              />
            </div>
          </div>
        </div>
      </div>
      <div
        class="footer-bottom border-t-[1px] border-solid border-[#eee] bg-[#f8f8fb] py-[10px] max-[991px]:py-[15px]"
      >
        <div
          class="mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
        >
          <div class="flex w-full flex-wrap">
            <div
              class="bb-bottom-info flex w-full flex-row items-center justify-between px-[12px] max-[991px]:flex-col"
            >
              <!-- Footer Copyright Start -->
              <div class="footer-copy max-[991px]:mb-[15px]">
                <div class="footer-bottom-copy">
                  <div
                    class="bb-copy text-center text-[13px] font-light tracking-[1px] text-[#777]"
                  >
                    Copyright ©
                    <a class="site-name text-primary"> {{ site.name }}</a>
                    تمامی حقوق محفوظ است. ارائه شده توسط {{ site.name }}
                  </div>
                </div>
              </div>
              <!-- Footer Copyright End -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
  import { useMenuStore } from "@/stores/menu";

  const footerStore = useMenuStore();

  const site = useSiteConfig();
</script>
