<template>
  <form-container ref="form">
    <base-row
      class="justify-center"
      :class="label ? 'items-center' : 'items-start'"
    >
      <base-col cols="12" sm="7" lg="8" class="pb-0 pt-0 sm:pb-3 sm:pt-2">
        <component
          :is="isPrice ? 'form-text-price-field' : 'form-text-field'"
          v-model="phoneNumber"
          :label="label"
          class="rounded-16 !p-0"
          height="48px"
          :rules="rule"
          :backgroundColor="backgroundColor"
          :placeHolder="placeHolder"
          :rounded="$display.smAndDown ? '12px' : '16px'"
        />
      </base-col>
      <base-col cols="12" sm="5" lg="4" class="pt-0" :class="btnWidth">
        <base-btn
          variant="solo"
          class="softBlue-outlined-btn btn-hover btn h-12 bg-primary text-14 font-normal text-white sm:text-16"
          :class="[
            $display.smAndDown ? 'w-full' : '',
            btnWidth,
            $display.smAndDown ? 'rounded-16' : 'rounded-12',
          ]"
          :loading="loading"
          @click="sendFormData"
        >
          {{ btnText }}
        </base-btn>
      </base-col>
    </base-row>
  </form-container>
</template>

<script setup>
  import { rules } from "@/utils/form-rules";

  const phoneNumber = defineModel("phoneNumber", {
    type: String,
    default: null,
  });

  const emit = defineEmits(["sendForm"]);

  defineProps({
    /**
     * set the label text for the form
     */
    label: {
      type: String,
      default: null,
    },

    /**
     * button text
     */
    btnText: {
      type: String,
      default: "شارژ حساب",
    },

    /**
     *
     */
    placeHolder: {
      type: String,
      default: "شماره تلفن خود را وارد کنید",
    },
    rule: {
      type: Array,
      default: () => [rules.phone, rules.required],
    },
    btnWidth: {
      type: String,
      default: "w-full",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    isPrice: {
      type: Boolean,
      default: false,
    },
    backgroundColor: {
      type: String,
      default: "white",
    },
  });

  const form = ref(null);

  const sendFormData = async () => {
    if (!form.value.validate()) {
      showErrorMessage(600);

      return;
    }

    emit("sendForm", phoneNumber.value);
    form.value.reset();
  };
</script>
