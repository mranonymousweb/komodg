<template>
  <footer class="footer-page bg-footer">
    <base-row class="justify-space-between items-center">
      <base-col
        cols="12"
        md="2"
        order="1"
        order-md="1"
        class="flex justify-center pb-10 pt-0 sm:pb-0 sm:pt-3"
      >
        <div class="w-full">
          <base-img
            :src="vianaLogo"
            :max-width="$display.phone ?? '180px'"
            width="100%"
            class="mx-auto md:ml-auto md:mr-0"
          />
        </div>
      </base-col>
      <base-col cols="12" md="8" order="2">
        <base-row>
          <base-col
            cols="12"
            md="5"
            lg="4"
            order="2"
            order-md="1"
            class="flex flex-col pt-0 sm:pt-3 md:items-center"
          >
            <div>
              <div>
                <h3 class="mb-5 text-14 font-extrabold text-primary sm:text-16">
                  {{ title1 }}
                </h3>
              </div>
              <div
                v-for="contact in contacts"
                :key="contact.title"
                class="mb-6"
              >
                <a
                  class="flex items-center justify-start"
                  :href="contact.href"
                  target="_blank"
                >
                  <div class="ml-4">
                    <base-img
                      :src="contact.icon"
                      min-width="18px"
                      min-height="16px"
                    />
                  </div>
                  <p class="text-13 font-semibold leading-16 text-secondary">
                    {{ contact.title }}
                  </p>
                </a>
              </div>
            </div>
          </base-col>
          <base-col
            cols="12"
            md="3"
            order="3"
            order-md="2"
            class="flex flex-col pt-0 sm:pt-3 md:items-center"
          >
            <div>
              <div>
                <h3 class="mb-5 text-14 font-extrabold text-primary sm:text-16">
                  {{ title2 }}
                </h3>
              </div>
              <div v-for="item in services" :key="item.title" class="mb-4">
                <nuxt-link :to="item.to" prefetch-on="interaction">
                  <p class="text-12 leading-16 text-secondary">
                    {{ item.title }}
                  </p>
                </nuxt-link>
              </div>
            </div>
          </base-col>
          <base-col
            cols="12"
            md="4"
            order="1"
            order-md="3"
            class="flex flex-col pb-10 sm:pb-4 md:items-center"
          >
            <div>
              <div>
                <h3 class="mb-5 text-14 font-extrabold text-primary sm:text-16">
                  {{ title3 }}
                </h3>
              </div>
              <div v-for="item in helpCenter" :key="item.title" class="mb-4">
                <a :href="item.url" target="_blank">
                  <p class="text-12 leading-16 text-secondary">
                    {{ item.title }}
                  </p>
                </a>
              </div>
            </div>
          </base-col>
        </base-row>
      </base-col>
      <base-col
        cols="12"
        md="2"
        class="pb-5 pt-0 sm:pb-0 sm:pt-3"
        order="6"
        order-md="3"
      >
        <div class="md:justify-space-between flex items-center justify-center">
          <a
            href="https://khorasan.irannsr.org/fa/page/105030-%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D9%87-%D8%A7%D8%B9%D8%B6%D8%A7.html?ctp_id=1086&id=46949"
            target="_blank"
            :class="$display.mdAndUp ? 'w-1/2' : 'w-fit'"
          >
            <base-img
              :max-width="$display.mdAndUp ? '100px' : undefined"
              min-width="80px"
              min-height="80px"
              :aspect-ratio="1 / 1"
              :src="senfLogo"
              :width="$display.mdAndUp ? '100%' : '100px'"
            />
          </a>
          <a
            href=""
            arget="_blank"
            :class="$display.mdAndUp ? 'w-1/2' : 'w-fit'"
          >
            <base-img
              :max-width="$display.mdAndUp ? '100px' : undefined"
              min-width="95px"
              min-height="95px"
              :aspect-ratio="1 / 1"
              :src="enamadLogo"
              :width="$display.mdAndUp ? '100%' : '100px'"
            />
          </a>
        </div>
      </base-col>
      <base-col
        cols="12"
        md="8"
        lg="9"
        class="pt-0 sm:pt-10"
        order="6"
        order-md="4"
      >
        <div class="flex justify-center md:justify-start">
          <p class="text-10 leading-20 text-secondary sm:text-12"
            >تمامی حقوق برای {{ copyRight }} محفوظ است.</p
          >
        </div>
      </base-col>
      <base-col
        v-if="$display.smAndDown"
        cols="12"
        class="pb-4 text-center"
        order="3"
      >
        <p class="text-12 leading-20 text-secondary">
          ما را در شبکه‌های اجتماعی دنبال کنید
        </p>
      </base-col>
      <base-col
        cols="12"
        md="4"
        lg="3"
        class="pb-10 pt-0 sm:pb-3 sm:pt-10"
        order="5"
        order-md="4"
      >
        <div
          class="m-auto flex w-full items-center justify-around sm:w-1/2 sm:justify-between md:w-full"
        >
          <a v-for="social in socials" :key="social.title" :href="social.url">
            <base-img
              :src="social.icon"
              :min-width="social.iconWidth || '22px'"
              :min-height="social.iconHeight || '22px'"
            />
          </a>
        </div>
      </base-col>
    </base-row>
  </footer>
</template>

<script>
  export default {
    props: {
      /**
       * icon of viana company in footer
       */
      vianaLogo: {
        type: String,
        default: "/img/footer/viana-logo.webp",
      },

      /**
       * icon url and links url
       */
      socials: {
        type: Object,
        default: () => {},
      },

      /**
       * how to contact us
       */
      contacts: {
        type: Object,
        default: () => {},
      },

      /**
       * helping users
       */
      helpCenter: {
        type: Object,
        default: () => {},
      },

      /**
       * services of viana system
       */
      services: {
        type: Object,
        required: true,
      },

      /**
       * title of text section 1
       */
      title1: {
        type: String,
        default: "",
      },

      /**
       * title of text section 2
       */
      title2: {
        type: String,
        default: "",
      },

      /**
       * title of text section 3
       */
      title3: {
        type: String,
        default: "",
      },

      /**
       * text of copyRight
       */
      copyRight: {
        type: String,
        default: "ویانا سیستم گستر توس",
      },

      /**
       * senfLogo icon url of
       */
      senfLogo: {
        type: String,
        default: "/img/footer/senf.svg",
      },

      /**
       * enamadLogo icon url
       */
      enamadLogo: {
        type: String,
        default: "/img/footer/enamad.svg",
      },
    },
  };
</script>

<style lang="scss" scoped>
  @use "@/assets/css/global.scss";
  @media (max-width: 599px) {
    .footer-page .base-img__img {
      position: inherit;
    }
  }

  .bg-footer {
    @include global.radial-bg(0.3, 0.2);
  }

  .bg-footer::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      360deg,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.4675) 50%,
      rgba(216, 215, 227, 0) 100%
    );
  }
</style>
