<template>
  <base-row>
    <base-col
      v-if="$display.xsAndDown"
      cols="12"
      class="mb-5 py-0 text-center sm:text-start"
    >
      <base-skeleton v-if="loading" class="h-[40px] w-full rounded-12" />
      <b v-else class="leading-48 px-2 text-16 font-extrabold sm:text-32">
        {{ title }}
      </b>
    </base-col>
    <base-col
      cols="12"
      md="6"
      order="2"
      order-md="1"
      class="md:justify-content-start flex justify-center pb-0 pt-5 sm:py-3"
    >
      <section
        class="flex h-full w-full flex-col items-center justify-center md:items-start"
      >
        <div class="mb-3 w-full sm:mb-0">
          <div v-if="loading" class="mb-4 w-full">
            <base-skeleton class="h-[30px] w-1/2 rounded-12" />
          </div>
          <b
            v-else
            class="leading-48 hidden px-2 text-32 font-extrabold text-dark-gray sm:block"
          >
            {{ title }}
          </b>
          <div v-if="loading" class="w-full">
            <base-skeleton class="h-[50px] w-full rounded-12" />
          </div>
          <div
            v-else
            class="mb-0 mt-0 px-2 text-center text-12 font-normal leading-24 text-dark-gray sm:mb-3 sm:mt-4 sm:text-justify sm:text-16"
            v-html="desc"
          />
        </div>
        <div class="form-field w-full">
          <client-only>
            <base-skeleton
              v-if="loading"
              class="mt-4 h-[300px] w-full rounded-12"
            />
            <form-container v-else ref="form">
              <form-base
                class="mb-4 sm:mb-3"
                :model="modelValue"
                :schema="schema"
              />
              <div class="px-2 text-left">
                <base-btn
                  variant="filled"
                  class="softBlue-outlined-btn btn-hover btn rounded-16 bg-primary px-8 py-2 text-14 text-white sm:text-16"
                  :class="$display.smAndDown ? 'w-full' : ''"
                  color="white"
                  height="48px"
                  :loading="loadingSend"
                  @click="sendFormData"
                >
                  ارسال
                </base-btn>
              </div>
            </form-container>
          </client-only>
        </div>
      </section>
    </base-col>
    <base-col cols="12" md="6" order="1" order-md="2" class="d- py-0 sm:py-3">
      <section class="flex h-full flex-col justify-center text-left">
        <base-skeleton
          v-if="loading"
          width=""
          height=""
          content-class="max-w-[500px] mx-auto h-24 w-24  md:h-full md:w-full md:ml-0 rounded-full"
        />
        <base-img
          v-else
          :src="img"
          :max-width="maxWidth"
          :max-height="maxHeight"
          :aspect-ratio="aspectRatio"
          class="mx-auto md:ml-0"
        />
      </section>
    </base-col>
  </base-row>
</template>

<script setup>
  import { rules } from "@/utils/form-rules";

  const emit = defineEmits(["sendForm"]);

  defineProps({
    /**
     * this is the title of section
     */
    title: {
      type: String,
      required: true,
    },

    /**
     * this is the description of title
     */
    desc: {
      type: String,
      required: true,
    },

    /**
     * this is image url
     */
    img: {
      type: String,
      required: true,
    },

    loadingSend: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    maxWidth: {
      type: String,
      default: "500px",
    },
    maxHeight: {
      type: String,
      default: "",
    },
    aspectRatio: {
      type: [String, Number],
      default: "",
    },
  });

  const { $display } = useNuxtApp();

  const form = ref(null);
  const modelValue = ref({});

  const schema = computed(() => {
    return {
      first_name: {
        type: "form-text-field",
        label: "نام و نام خانوادگی",
        col: {
          cols: 12,
          sm: 6,
        },
        rules: [rules.required, rules.persian_string],
        required: true,
        placeholder: "احمد احمدی",
        backgroundColor: "white",
        hideDetails: false,
        height: "48px",
        rounded: $display.smAndDown ? "12px" : "16px",
      },

      cellphone: {
        type: "form-text-field",
        label: "شماره همراه",
        col: {
          cols: 12,
          sm: 6,
        },
        rules: [rules.required, rules.phone],
        required: true,
        placeholder: "091501234567",
        backgroundColor: "white",
        hideDetails: false,
        height: "48px",
        rounded: $display.smAndDown ? "12px" : "16px",
      },

      desc: {
        type: "form-text-area",
        label: "پیام (اختیاری)",
        col: {
          cols: 12,
        },
        rules: [rules.required],
        required: true,
        backgroundColor: "white",
        rounded: $display.smAndDown ? "12px" : "16px",
        height: "150px",
      },
    };
  });

  const initForm = () => {
    modelValue.value = makeModel(schema.value);
    nextTick(() => {
      form.value?.resetValidation();
    });
  };

  const sendFormData = async () => {
    if (!form.value.validate()) {
      showErrorMessage(600);

      return;
    }

    emit("sendForm", modelValue.value);
    initForm();
  };

  onMounted(() => {
    initForm();
  });
</script>

<style lang="scss">
  .form-field .v-label.v-field-label {
    color: black !important;
    opacity: 1;
    font-weight: 400;
    /* font-size: 16px; */
    line-height: 25px;
  }

  .form-field .v-field__outline {
    --v-field-border-opacity: 1 !important;
    --v-field-border-width: 0 !important;
  }
</style>
