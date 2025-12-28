<template>
  <base-row v-if="loading" no-gutters class="justify-space-evenly items-center">
    <base-col sm="3" cols="12" class="m-auto">
      <v-skeleton-loader width="100%" height="100%" />
    </base-col>
    <base-col sm="8" cols="12">
      <v-container fluid>
        <div>
          <v-skeleton-loader type="text" width="100%" />
          <v-skeleton-loader type="text" width="100%" />
        </div>
        <base-divider class="my-5" />
        <div v-for="(item, index) in 4" :key="index">
          <elements-title-box-item-5 :loading="loading" />
        </div>
      </v-container>
    </base-col>
  </base-row>
  <base-row v-else no-gutters class="justify-space-evenly items-center">
    <base-col sm="3" cols="12" class="expand m-auto">
      <base-img
        :src="src"
        width="100%"
        :aspect-ratio="1 / 1"
        class="rounded-lg"
      />
    </base-col>

    <base-col sm="8" cols="12">
      <v-container fluid>
        <div>
          <p class="red--text text-20 font-semibold">
            {{ title }}
          </p>
          <span class="gray-text my-2 text-14 font-semibold">
            {{ subtitle }}
          </span>
        </div>
        <base-divider class="my-5" />
        <div class="my-2 text-14 font-semibold" v-html="desc" />

        <div v-for="(item, index) in computedDetails" :key="index">
          <elements-title-box-item-5
            v-if="item.desc"
            :title="item.title"
            :src="item.src"
            :desc="item.desc"
            :link="item.link"
          />
        </div>
      </v-container>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       *the title of the item
       */
      title: {
        type: String,
        default: "",
      },

      /**
       * the desc of the item
       */
      desc: {
        type: String,
        default: "",
      },

      /**
       * the subtitle of the item
       */
      subtitle: {
        type: String,
        default: "",
      },

      /**
       *  the url of the  elements-title-box-item-5

       */
      src: {
        type: String,
        default: "",
      },

      /**
       * the email address of the elements-title-box-item-5
       */
      email: {
        type: String,
        default: "",
      },

      /**
       * the website address  of the elements-title-box-item-5
       */
      website: {
        type: String,
        default: "",
      },

      /**
       * the phone number  of the elements-title-box-item-5
       */
      phone: {
        type: String,
        default: "",
      },

      /**
       * the name of the elements-title-box-item-5
       */
      manager: {
        type: String,
        default: "",
      },

      /**
       * the address of the elements-title-box-item-5
       */
      address: {
        type: String,
        default: "",
      },

      /**
       * the chiefs of the elements-title-box-item-5
       */
      chiefs: {
        type: String,
        default: "",
      },

      /**
       * the skelete loader element
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },

    computed: {
      computedDetails() {
        return [
          {
            src: "mdi-account-group",
            title: "",
            desc: this.chiefs || null,
          },
          {
            src: "mdi-account",
            title: "مدیرعامل",
            desc: this.manager || null,
          },
          {
            src: "mdi-map-marker",
            title: "آدرس",
            desc: this.address || null,
            link: null,
          },

          {
            src: "mdi-phone",
            title: "تلفن ثابت",
            desc: this.phone || null,
            link: null,
          },
          {
            src: "mdi-email",
            title: "پست الکترونیک",
            desc: this.email || "",
            link: this.email ? `mailto:${this.email}` : null,
          },
          {
            src: "mdi-link-variant",
            title: "وب",
            desc: this.website || null,
            link: this.website
              ? this.website.includes("http://") ||
                this.website.includes("https://")
                ? this.website
                : `https://${this.website}`
              : null,
          },
        ];
      },
    },
  };
</script>
