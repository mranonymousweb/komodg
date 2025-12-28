<template>
  <base-dialog v-model="dialog">
    <div class="mb-3 flex items-center justify-between">
      <div class="text-16 font-bold">اطلاعات تماس</div>
      <base-btn
        variant="text"
        class="bg-transparent"
        size="sm"
        @click="dialog = false"
      >
        <nuxt-icon name="mdi:close" class="text-25 text-primary" />
      </base-btn>
    </div>

    <div
      class="my-3 rounded-8 border-2 border-dashed border-tomato bg-tomato/10 p-3 text-12"
    >
      درخواست بیعانه خارج از {{ site.name }}، از نشانه‌های کلاهبرداری
      <br />
      برای هر نوع پرداخت (بیعانه یا کل مبلغ)، از «پرداخت امن {{ site.name }}»
      استفاده کنید.
    </div>

    <div class="mt-2 flex items-center">
      <span>شماره تماس:</span>
      <div class="flex-1" />
      <base-btn variant="text" size="sm" @click="handleCall">
        {{ cellphone }}
      </base-btn>
      <base-btn
        variant="solid"
        :disabled="hasCall"
        class="rounded-md bg-primary px-4 py-1 text-white"
        icon="mdi:content-copy"
        size="sm"
        square
        iconSize="24"
        @click="copy"
      />
    </div>
  </base-dialog>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  const dialog = defineModel({
    type: Boolean,
    default: false,
  });

  ///// props/emits /////
  const props = defineProps({
    cellphone: {
      type: String,
      default: "",
    },
  });

  const site = useSiteConfig();

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  const handleCall = () => {
    if (props.cellphone) window.open("tel:" + props.cellphone);
  };

  const copy = () => {
    copyText(props.cellphone);
    showMessage(1022);
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
