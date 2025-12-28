<template>
  <base-row>
    <base-col :cols="12" class="py-0">
      <div
        :class="[{ 'text-center': centerText, 'text-right': rightText }]"
        class="mb-n2 mr-2 text-right text-primary"
      >
        {{ label }}
      </div>
    </base-col>
    <base-col cols="12">
      <base-row>
        <base-col cols="12" sm="8">
          <base-text-field
            v-model="vModel"
            :bg-color="$attrs.disabled ? 'grey' : 'grey lighten-2'"
            solo
            flat
            rounded
            :height="height"
            class="flex items-center rounded-lg text-center"
            v-bind="$attrs"
            label=""
            dense
            :disabled="initDisable || disable"
            @keyup.enter="onSubmitCoupon"
          />
        </base-col>
        <base-col cols="12" sm="4" class="md:mr-n3 flex items-center py-3">
          <base-btn
            :color="disable ? 'var(--dark-gray)' : 'var(--primary)'"
            class="white-text rounded-lg"
            :loading="loading"
            block
            :height="height"
            elevation="0"
            :disabled="initDisable || disable"
            @click="onSubmitCoupon"
          >
            اعمال کد تخفیف
          </base-btn>
        </base-col>
      </base-row>
    </base-col>
  </base-row>
</template>

<script>
  import { useServices } from "@/services";

  export default {
    name: "VCouponInput",
    props: {
      modelValue: {
        type: String,
        required: true,
      },

      centerText: {
        type: Boolean,
        default: false,
      },

      rightText: {
        type: Boolean,
        default: true,
      },

      height: {
        type: String,
        default: null,
      },

      label: {
        type: String,
        default: "",
      },

      initDisable: {
        type: Boolean,
        default: false,
      },

      modelType: {
        type: [String, undefined],
        default: undefined,
      },
    },

    emits: ["setCoupon", "update:modelValue"],
    data() {
      return {
        loading: false,
        coupon: {},
        disable: false,
      };
    },

    computed: {
      vModel: {
        get() {
          return this.modelValue;
        },

        set(value) {
          this.$emit("update:modelValue", value);
        },
      },
    },

    methods: {
      onSubmitCoupon() {
        if (!this.loading) this.loading = true;

        const services = useServices();

        services.coupon
          .check(this.vModel, { model_type: this.modelType })
          .then((response) => {
            this.loading = false;
            this.$emit("setCoupon", this.vModel, response.data);
            toast.success("کد تخفیف شما با موفقیت اعمال شد");
            this.disable = true;
          })
          .catch((error) => {
            console.log("coupons error", error);
            this.loading = false;
            toast.error("کد تخفیف نا معتبر است");
          });
      },
    },
  };
</script>

<style scoped lang="scss">
  .text-center {
    text-align: center;
  }
  .text-right {
    text-align: right;
  }
</style>
