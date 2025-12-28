<template>
  <div>
    <base-dialog v-model="dialog" parentContentClass="!z-[1000]">
      <h3 class="text-lg font-bold">هشدار</h3>
      <div class="py-4" v-html="text" />
      <div class="modal-action">
        <button class="btn btn-error px-10 text-white" @click="reject">
          خیر
        </button>
        <button class="btn btn-success px-10 text-white" @click="accept">
          بله
        </button>
      </div>
    </base-dialog>
    <slot />
  </div>
</template>

<script setup>
  const dialog = ref(false);
  const text = ref("");
  const onConfirm = ref(() => {});

  const getConfirmation = (confirmText, confirmCallback = () => {}) => {
    console.log("getConfirmation");
    text.value = confirmText;
    onConfirm.value = confirmCallback;
    dialog.value = true;
  };

  provide("getConfirmation", getConfirmation);

  const close = () => {
    dialog.value = false;
    text.value = "";
    onConfirm.value = () => {};
  };

  const accept = () => {
    onConfirm.value?.();
    close();
  };

  const reject = () => {
    close();
  };
</script>
