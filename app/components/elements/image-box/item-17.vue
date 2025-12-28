<template>
  <div class="image-box-item-17 flex flex-col items-center gap-1">
    <user-dashboard-avatar-dialog :img="img" />
    <div class="flex flex-col items-center justify-center font-normal">
      <span class="text-16 text-dark-gray">{{ fullName }}</span>
      <span class="dark-black-transparent-text text-14">{{ cellphone }}</span>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * this is image profile
     */
    img: {
      type: String,
      required: true,
    },

    /**
     * full name of person in bottom of image
     */
    fullName: {
      type: String,
      required: true,
    },

    /**
     * cellphone of person in bottom of full name
     */
    cellphone: {
      type: String,
      required: true,
    },
  });

  // const editIcon = "img/dashboard/edit-profile.svg";
</script>

<style lang="scss">
  .image-box-item-17 {
    .edit {
      top: 35%;
      right: 35%;
    }

    .imgBG {
      background: #c0cbf9cc;
    }
  }
</style>
