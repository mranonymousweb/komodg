<template>
  <div class="flex flex-col items-center justify-center">
    <base-row
      no-gutters
      class="justify-space-center items-center"
      :class="textColor"
    >
      <base-col cols="12" class="mt-5 flex items-center justify-center">
        <p class="text-20" :class="classTitle">{{ title }}</p>
      </base-col>
      <base-col cols="12" class="mb-2 mt-3 flex items-center justify-center">
        <h2 class="font-weight-bold text-22" :class="classLabel">
          {{ label }} &nbsp;
        </h2>
        <p class="white-text text-24 font-extrabold" :class="className">
          {{ name }}
        </p>
      </base-col>
    </base-row>
    <div class="active" />
  </div>
</template>

<script>
  export default {
    props: {
      /**The first text is the site name */
      title: {
        type: String,
        default: "سایت نوبت دهی کلینیک",
      },

      textColor: {
        type: String,
        default: "white-text",
      },

      /**The first text of the second line comes before the name */
      label: {
        type: String,
        default: "پروفسور",
      },

      /**
       * The second text of the second line is the doctor's name
       */
      name: {
        type: String,
        default: "محمد فرامرزی ",
      },
      /** style class for title*/

      classTitle: {
        type: String,
        default: "text-20",
      },
      /** style class for Label*/

      classLabel: {
        type: String,
        default: "",
      },
      /** style class for name*/

      className: {
        type: String,
        default: "",
      },
    },
  };
</script>

<style scoped lang="scss">
  .active {
    width: 20px;
    height: 3px;
    background-color: var(--green);
    margin-top: 2px;
  }
</style>
