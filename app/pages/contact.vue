<template>
  <section class="gi-contact py-[40px] max-[767px]:py-[30px]">
    <div
      class="relative mx-auto flex flex-wrap items-center justify-between min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
    >
      <div
        class="section-title-2 mb-[20px] flex w-full flex-col items-center justify-center pb-[20px]"
      >
        <h2
          class="gi-title font-manrope relative mb-[0] inline p-[0] text-[26px] font-semibold capitalize leading-[1] text-[#4b5966]"
        >
          با ما <span class="text-[#5caf90]">در ارتباط باشید </span>
        </h2>
        <p
          class="mt-[15px] max-w-[400px] text-center text-[14px] leading-[23px] text-[#777]"
        >
          لطفاً یک موضوع مرتبط با پرسش خود را از لیست زیر انتخاب کنید. اگر موردی
          که نیاز دارید را پیدا نکردید، فرم تماس ما را پر کنید.
        </p>
      </div>
      <div class="gi-contact-detail my-[-12px] flex w-full flex-wrap">
        <div
          v-for="(item, index) in contactInfos"
          :key="index"
          class="w-full px-[12px] py-[12px] min-[576px]:w-[50%] min-[992px]:w-[33.33%]"
        >
          <div
            class="gi-box relative h-full rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#f8f8fb] p-[24px] transition-all duration-[0.3s] ease-in-out"
          >
            <div
              class="detail flex flex-col items-center justify-center text-center"
            >
              <div
                class="icon mb-[15px] flex h-[70px] w-[70px] flex-col items-center justify-center rounded-[5px] bg-[#4b5966] text-center"
              >
                <nuxt-icon
                  :name="item.icon"
                  size="25"
                  class="text-[25px] leading-[1] text-[#fff]"
                />
              </div>
              <div class="info text-center">
                <h3
                  class="title mb-[6px] text-[20px] font-semibold capitalize leading-[1.2] tracking-[0.01rem] text-[#4b5966]"
                >
                  {{ item.title }}
                </h3>
                <p
                  class="m-[0] text-[14px] font-light leading-[28px] tracking-[0.02rem] text-[#777]"
                >
                  <i
                    class="fa fa-envelope text-center text-[14px] text-[#777]"
                    aria-hidden="true"
                  />
                  &nbsp; {{ item?.desc1 }}
                </p>
                <p
                  class="m-[0] text-[14px] font-light leading-[28px] tracking-[0.02rem] text-[#777]"
                >
                  <i
                    class="fa fa-globe text-center text-[14px] text-[#777]"
                    aria-hidden="true"
                  />
                  &nbsp; {{ item.desc2 }}
                </p>
              </div>
            </div>
            <div class="space" />
          </div>
        </div>
      </div>
      <div class="flex w-full flex-wrap pt-[80px] max-[576px]:pt-[60px]">
        <div class="w-full px-[12px] min-[768px]:w-[50%]">
          <iframe
            src="http://maps.google.com/maps?q=-12.942227,-38.480291&amp;z=15&amp;output=embed"
            class="mb-[-7px] h-full w-full rounded-[5px] border-[1px] border-solid border-[#eee] max-[767px]:h-[300px]"
            allowfullscreen=""
          />
        </div>
        <div class="w-full px-[12px] min-[768px]:w-[50%]">
          <form-container ref="formRef" class="w-full max-[767px]:mt-[50px]">
            <div class="form-group mb-4">
              <form-base :model="model" :schema="schema" />
            </div>

            <div class="text-left">
              <button
                class="gi-btn-2 mr-auto rounded-[5px] bg-[#5caf90] px-8 py-[10px] text-center text-[14px] font-medium text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                @click="submit"
              >
                ثبت
              </button>
            </div>
          </form-container>
        </div>
      </div>
    </div>
  </section>
  <!-- <div class="contact-page global-breakpoint">
    <div class="background">
      <elements-text-box-item-5
        :title="settingStore.settings?.setting_contact_page_hero_title"
        :subTitle="settingStore.settings?.setting_contact_page_hero_desc"
        isNoGutters
        titleClass="font-extrablack text-primary mb-5 sm:mb-10 text-20 sm:text-[48px] mx-auto text-center"
        subTitleClass="font-normal text-12 sm:text-14 leading-24 text-dark-gray text-center mx-auto"
        class="mx-4 sm:mx-16 lg:mx-300 pt-16"
      />
      <common-advice-form
        :img="settingStore.settings?.setting_contact_page_form_img"
        :title="settingStore.settings?.setting_contact_page_form_title"
        class="mx-4 sm:mx-16 mx-lg-150 mt-md-100 mt-10 sm:mt-16"
        consultSlug="contact-us"
      />
    </div>
    <div class="posititon-relative d-fex justify-center mt-16 mt-md-150">
      <div
        class="w-full sm:w-1/2 sm:gap-8 sm:mx-auto flex justify-around sm:justify-center z-2 relative mt-md-100 links-box"
      >
        <elements-image-box-item-20
          v-for="social in menuStore.menus?.['شبکه‌های اجتماعی']?.children"
          :key="social.icon"
          :img="social.icon"
          :hoverImg="social.hover"
          :link="social.url"
          :title="social.url"
        />
      </div>
      <location-viana class="background-location" />
    </div>
  </div> -->
</template>

<script setup>
  import { useContactApi } from "@/composables/models/contact/api";
  import { useGlobalSchema } from "@/composables/models/globalSchema";

  const { createContact } = useContactApi();

  const formRef = ref(null);

  const contactInfos = [
    {
      title: "ایمیل و وبسایت",
      icon: "mdi:email",
      desc1: "mail.example@gmail.com",
      desc2: "www.yourdomain.com",
    },

    {
      title: "ارتباط تلفنی",
      icon: "mdi:cellphone",
      desc1: "(+91)-9876XXXXX",
      desc2: "(+91)-9876XXXXX",
    },

    {
      title: "آدرس",
      icon: "mdi:map-marker-outline",
      desc1: "Ruami Mello Moraes Filho, 987 - Salvador - MA, 40352, Brazil.",
    },
  ];

  const { model, schema } = useGlobalSchema({
    full_name: {
      type: "form-text-field",
      placeholder: "نام و نام خانوادگی",
      class: "text-dark-gry !py-0",
      backgroundColor: "white",
      variant: "outlined",
      height: "2.75rem",
      rules: [rules.required],
      col: { cols: 12 },
    },
    email: {
      type: "form-text-field",
      placeholder: "ایمیل",
      backgroundColor: "white",
      class: "!py-0",
      variant: "outlined",
      height: "2.75rem",
      col: { cols: 12 },
    },
    phone: {
      type: "form-text-field",
      placeholder: "تلفن همراه",
      backgroundColor: "white",
      class: "!py-0",
      variant: "outlined",
      height: "2.75rem",
      rules: [rules.required, rules.cellphone],
      col: { cols: 12 },
    },
    message: {
      type: "form-text-area",
      placeholder: "پیام",
      backgroundColor: "white",
      class: "!py-0",
      variant: "outlined",
      rules: [rules.required],
      col: { cols: 12 },
    },
  });

  const submit = async () => {
    if (!formRef.value.validate()) return showErrorMessage(600);

    createContact(postPrepare(model));
  };
</script>

<style lang="scss" scoped>
  @use "@/assets/css/global.scss";
  .contact-page {
    .background-location {
      @include global.radial-bg(0.5, 0.5, 80%, 220%);
    }
  }

  @media screen and (min-width: 960px) {
    .mt-md-100 {
      margin-top: 100px !important;
    }
    .mt-md-150 {
      margin-top: 150px !important;
    }
  }

  @media screen and (min-width: 1200px) {
    .mx-lg-150 {
      margin-left: 150px !important;
      margin-right: 150px !important;
    }
  }
  @media screen and (max-width: 960px) {
    .mt-smAndDown {
      margin-top: 300px !important;
    }
  }

  .links-box {
    transform: translateY(50%);
  }
</style>
