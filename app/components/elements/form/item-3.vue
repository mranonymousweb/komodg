<template>
  <form-container ref="form" class="form-3 space-y-6 rounded-e-16 bg-white">
    <div class="space-y-2">
      <div class="text-16/24 font-bold text-dark-gray">{{ title1 }}</div>
      <div class="flex">
        <base-btn
          variant="outlined"
          color="bg-green-1"
          class="!h-auto !min-h-0 flex-1 rounded-e-[0] rounded-s-12 border-2 !border-green-1 text-green-1 hover:bg-transparent"
          @click="employees++"
        >
          <div class="flex items-center justify-center p-3">
            <nuxt-icon name="mdi:plus" class="text-24 text-green-1" />
          </div>
        </base-btn>
        <form-text-field
          v-model="employees"
          rounded="0"
          variant="outlined"
          placeholder="32"
          class="employees-form !p-0"
          height="32px"
          maxlength="5"
          min="1"
          :rules="[rules.required, rules.numeric]"
        />

        <base-btn
          variant="outlined"
          color="bg-green-1"
          class="!h-auto !min-h-0 flex-1 rounded-e-12 rounded-s-[0] border-2 !border-green-1 text-green-1 hover:bg-transparent"
          @click="employees > 1 && employees--"
        >
          <div class="flex items-center justify-center p-3">
            <nuxt-icon name="mdi:minus" class="text-24 text-green-1" />
          </div>
        </base-btn>
      </div>
    </div>
    <div class="space-y-2">
      <div class="text-16/24 font-bold text-dark-gray">{{ title2 }}</div>
      <div>
        <form-text-field
          v-model="cellphone"
          rounded="12px"
          variant="outlined"
          placeholder="۰۹۱۲۱۲۳۴۵۶۷"
          class="form cellphone-form !p-0"
          height="48px"
          :rules="[rules.required, rules.cellphone]"
        />
      </div>
    </div>
    <div class="space-y-5">
      <div class="text-16/24 font-bold text-dark-gray">{{ title3 }}</div>
      <div class="text-16/24 text-dark-gray">
        {{ priceFormatted }}
      </div>
    </div>
    <base-btn
      v-if="isBtn"
      :variant="btnVariant"
      :class="btnclass"
      class="mt-10 w-full rounded-16 bg-green-1 p-3 !text-white hover:!bg-green-1"
      :loading="loadingSend"
      @click="clickBtn"
    >
      {{ btnText }}
    </base-btn>
  </form-container>
</template>

<script setup>
  ///// imports /////
  import { rules } from "@/utils/form-rules";

  ///// page meta /////

  ///// v-models /////
  const employees = defineModel("employees", {
    type: [Number, String],
    default: 1,
  });

  const cellphone = defineModel("cellphone", {
    type: [Number, String],
    default: "",
  });

  ///// props/emits /////
  const emit = defineEmits(["clickBtn"]);

  const props = defineProps({
    /**
     *
     */
    title1: {
      type: String,
      default: "تعداد کارمندان",
    },
    /**
     *
     */
    title2: {
      type: String,
      default: "شماره تلفن",
    },
    /**
     *
     */ title3: {
      type: String,
      default: "مجموع هزینه",
    },
    /**
     *
     */
    isBtn: {
      type: Boolean,
      default: true,
    },
    /**
     * btn text
     */
    btnText: {
      type: String,
      default: "ثبت درخواست",
    },
    /**
     * btn variant
     */
    btnVariant: {
      type: String,
      default: "text",
    },
    /**
     *
     */
    btnclass: {
      type: String,
      default: "purple",
    },

    /**
     *
     */
    price: {
      type: [String, Number],
      default: "",
    },
    /**
     *
     */
    loadingSend: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////
  const form = ref(null);

  ///// composables/stores /////

  ///// computed /////
  const priceFormatted = computed(() =>
    props.price > 0 ? `${formatNumber(props.price)} تومان` : props.price,
  );

  ///// functions /////
  const clickBtn = async () => {
    if (!form.value.validate()) {
      showErrorMessage(600);

      return;
    }

    emit("clickBtn", employees.value, cellphone.value);
  };

  ///// watchers /////

  ///// lifecycle /////
</script>

<style lang="scss">
  .form-3 {
    .form {
      .form-text-field-input {
        @apply border-2 !border-green-1 bg-transparent;
      }
    }
    .employees-form {
      .form-text-field-input {
        @apply border-x-0 border-y-2 !border-green-1 bg-transparent;
      }
    }
  }
</style>
