<template>
  <base-row class="justify-center">
    <base-col cols="12">
      <div v-if="title" class="mb-2 text-justify sm:text-center md:mb-5">
        <b class="text-20 font-extrabold text-dark-gray sm:text-32">
          {{ title }}
        </b>
      </div>
      <div
        class="text-justify text-12 font-normal leading-24 text-dark-gray sm:text-center sm:text-16"
        :class="[
          descClass,
          lineText ? ($display.smAndUp ? lineText : 'five-leading-text') : '',
          pxSm,
        ]"
        v-html="desc"
      />
    </base-col>
    <base-col cols="12" md="7" class="p-0">
      <slot />
    </base-col>
  </base-row>
</template>

<script setup>
  const props = defineProps({
    /**
     * this is the title
     */
    title: {
      type: String,
      default: null,
    },

    /**
     * this is the description of title (subtitle)
     */
    desc: {
      type: String,
      required: true,
    },

    /**
     * set line text
     */
    line: {
      type: String,
      default: null,
    },

    /**
     * set the padding x
     */
    pxSm: {
      type: String,
      default: "md:px-16",
    },

    /**
     * description classes
     */
    descClass: {
      type: String,
      default: "",
    },
  });

  const lineText = computed(() => {
    return props.line ? `${props.line}-leading-text` : null;
  });
</script>
