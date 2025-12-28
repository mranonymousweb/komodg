<template>
  <div>
    <!-- دکمه انتخاب شهر -->
    <base-btn
      variant="text"
      :loading="loadingCounty"
      color="#fff"
      class="!block !p-0"
      fit
      @click="openDialog"
    >
      <div class="flex items-center gap-1">
        <nuxt-icon
          v-if="$display.mdAndUp"
          name="mdi-map-marker-outline"
          class="text-24"
        />
        <span>
          {{ countyStore.selectedCounty?.name || 'شهر' }}
        </span>
      </div>
    </base-btn>

    <!-- دیالوگ -->
    <base-dialog
      v-model="showDialog"
      contentClass="md:!max-w-[40dvw] !max-h-none !h-[100%] md:!h-[500px] w-full h-full md:w-auto md:h-auto rounded-none md:rounded-lg"
    >
      <!-- دکمه بستن -->
      <base-btn
        variant="text"
        class="!absolute left-0 top-0 !text-error"
        icon="mdi:close"
        @click="showDialog = false"
      />

      <div class="flex h-full flex-col">
        <h3 class="text-20 font-bold">انتخاب شهر</h3>

        <!-- شهرهای محبوب -->
        <div class="mt-2 flex flex-wrap">
          <base-btn
            v-for="value in popularCounties"
            :key="value.id"
            :variant="selectedCounty?.id === value.id ? undefined : 'outlined'"
            size="sm"
            class="m-1 rounded-full"
            @click="selectedCounty = value"
          >
            {{ value.name }}
            <nuxt-icon name="mdi:chevron-left" class="mr-1" />
          </base-btn>
        </div>

        <!-- شهر انتخاب‌شده -->
        <div
          v-if="selectedCounty"
          class="flex items-center justify-between"
        >
          <base-chip class="my-2 !h-fit" color="primary">
            <span class="p-1 text-white">
              {{ selectedCounty.name }}
            </span>
          </base-chip>

          <base-btn variant="text" class="!block !p-0" @click="reset">
            <div class="flex items-center gap-1">
              <nuxt-icon
                name="mdi:trash-can-outline"
                class="text-16 text-error"
              />
              <span class="text-16 text-error">حذف</span>
            </div>
          </base-btn>
        </div>

        <!-- لیست همه شهرها -->
        <elements-box-item-37
          v-model="selectedCounty"
          :items="safeCounties"
          itemTitle="name"
          class="flex-1"
        />

        <!-- دکمه‌ها -->
        <div class="mt-[10px] flex gap-1">
          <base-btn
            variant="outlined"
            class="flex-1 hover:!text-white"
            @click="reject"
          >
            انصراف
          </base-btn>

          <base-btn class="flex-1 !text-white" @click="confirm">
            تایید
          </base-btn>
        </div>
      </div>
    </base-dialog>
  </div>
</template>

<script setup>
/* ---------------- refs ---------------- */
const showDialog = ref(false)
const selectedCounty = ref(null)
const loadingCounty = ref(false)

/* ---------------- store ---------------- */
const countyStore = useCountyStore()

/* ---------------- computed ---------------- */

// اطمینان از آرایه بودن counties
const safeCounties = computed(() => {
  return Array.isArray(countyStore.counties)
    ? countyStore.counties
    : []
})

const popularCounties = computed(() => {
  return safeCounties.value.filter(c => c.is_featured)
})

/* ---------------- methods ---------------- */

const openDialog = async () => {
  showDialog.value = true

  if (!safeCounties.value.length) {
    loadingCounty.value = true
    await countyStore.getCounties()
    loadingCounty.value = false
  }
}

const confirm = () => {
  countyStore.selectedCounty = selectedCounty.value
  showDialog.value = false
}

const reject = () => {
  selectedCounty.value = null
  showDialog.value = false
}

const reset = () => {
  selectedCounty.value = null
}

/* ---------------- watch ---------------- */

watch(showDialog, (val) => {
  if (val && countyStore.selectedCounty?.id) {
    selectedCounty.value = countyStore.selectedCounty
  }
})
</script>
