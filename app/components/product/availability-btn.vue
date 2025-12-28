<template>
  <span>
    <div class="cursor-pointer">
      <base-loader v-if="loadingAvailability" indeterminate size="20" />

      <nuxt-icon
        v-else
        :size="$display.lgAndUp ? '20' : '30'"
        :name="availabilityId ? 'base:bell' : 'mdi:bell-ring-outline'"
        class="mt-1"
        @click.stop="userStore?.user?.id ? submit() : (show = true)"
      />

      {{ availabilityId }}</div
    >
    <base-dialog-quick-form
      v-model="show"
      :schema="schema"
      service="availability"
      :prepareData="(data) => data.append('variant_id', variantId)"
      @onComplete="onComplete"
    >
      به من اطلاع بده

      <template #top>
        <div class="text-center">
          <nuxt-icon name="mdi:information" class="bg-primary" size="40" />
        </div>
      </template>
    </base-dialog-quick-form>
  </span>
</template>

<script setup>
  import { useAvailabilityApi } from "@/composables/models/availability/api";
  import { useUserStore } from "@/stores/user";
  import { rules } from "@/utils/form-rules";

  const props = defineProps({
    variantId: {
      type: String,
      required: true,
    },
  });

  const schema = ref({
    cellphone: {
      type: "form-text-field",
      label: "تلفن همراه ",
      rules: [rules.required],
      required: true,
      col: { cols: 12 },
    },
  });

  const userStore = useUserStore();
  const show = ref(false);

  const availabilityId = ref(null);

  const {
    availability,
    availabilities,
    getAllAvailabilities,
    loadingAvailability,
    destroyAvailability,
    createAvailability,
  } = useAvailabilityApi();

  const submit = async () => {
    if (availability.value.id) destroyAvailability(availability.value.id);
    else
      createAvailability({
        variant_id: props.variantId,
        user_id: userStore?.user?.id,
        cellphone: userStore?.user?.cellphone,
      });
  };

  getAllAvailabilities({
    conditions: {
      user_id: userStore?.user?.id,
      variant_id: props.variantId,
    },
    server: false,
  });

  availabilityId.value = availabilities.value.length
    ? availabilities.value?.[0]?.id
    : null;
</script>
