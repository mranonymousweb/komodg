<template>
  <div class="order-dialog">
    <base-btn
      variant="text"
      class="bg-transparent !text-dark-gray"
      @click="dialog = true"
    >
      <div class="flex items-center gap-1">
        <span> موارد بیشتر </span>
        <span>
          <nuxt-icon name="mdi:chevron-down" class="text-22 text-dark-gray" />
        </span>
      </div>
    </base-btn>
    <base-dialog
      v-model="dialog"
      width="auto"
      contentClass="bg-gradient-to-r from-[rgba(73,138,234,0.3)] via-[rgba(98,88,203,0.3)] to-[rgba(98,88,203,0.3)] border-white rounded-16 relative flex flex-col items-center justify-between"
    >
      <template #default>
        <div class="dialog-backgro">
          <div class="absolute left-0 top-0">
            <base-btn
              variant="text"
              class="bg-transparent"
              @click="dialog = false"
            >
              <nuxt-icon name="mdi:close" class="text-25 text-primary" />
            </base-btn>
          </div>
          <div class="">
            <elements-image-box-item-18
              :img="item?.variant?.product?.image || 'img/default.jpg'"
              imgWidth="80px"
              imgClass="mx-auto !w-fit"
              :title="item?.variant?.full_title"
              textContentClass="mx-auto"
              titleClass="font-normal text-16 text-center text-dark-gray"
            />
          </div>
          <!-- pending API TODO for download link -->
          <!-- <div class="flex flex-col items-center">
            <elements-text-box-item-5
              subTitle="با کلیک بر روی لینک زیر نرم‌افزار خود را دانلود کنید"
              class="mb-2"
            />
            <base-btn
              class="text-white bg-primary font-extrabold text-16 w-52 h-12 rounded-16"
              >لینک دانلود</base-btn
            >
          </div> -->
          <!-- <div class="flex flex-col items-center w-full"> -->
          <!-- TODO : Delete this? -->
          <!-- <elements-text-box-item-5
              subTitle="اطلاعات ورود"
              subTitleClass="text-center w-full"
              class="mb-5"
            /> -->
          <div class="mx-auto w-1/2">
            <elements-text-box-item-5
              v-for="(value, index) in item?.variant?.values"
              :key="value?.attribute_id + value?.create_by ?? index"
              :title="`${value?.attribute?.name} :`"
              :subTitle="value?.title"
              titleClass="text-start text-dark-gray text-16"
              horizontal
              class="px-15 mx-auto py-12"
            />
          </div>
          <!-- </div> -->
        </div>
      </template>
    </base-dialog>
  </div>
</template>

<script setup>
  defineProps({
    item: {
      type: [Object, Array],
      default: () => {},
    },
  });

  const dialog = ref(false);
</script>

<style lang="scss">
  .order-dialog {
    .dialog-background:before {
      background: linear-gradient(
        215.96deg,
        rgba(73, 138, 234, 0.3) 6.8%,
        rgba(98, 88, 203, 0.3) 70.8%
      ) !important;
    }

    .dialog-background:before {
      content: "";
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      right: 0;
      backdrop-filter: blur(200px);
      background: #faf9f9c4 !important;
      z-index: -1;
      border-radius: inherit;
    }
  }
</style>
