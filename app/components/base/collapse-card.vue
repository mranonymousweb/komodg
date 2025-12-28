<template>
  <div :class="{ 'pointer-events-none opacity-70': loading }">
    <div :class="mergedTitleClass" @click="showCard">
      <slot name="title">
        <div>
          {{ title }}
        </div>
      </slot>

      <slot v-if="show" name="editDeleteButtons" />
      <base-btn
        v-if="showIcon"
        variant="text"
        :color="color"
        :class="btnClass"
        @click.stop="showAndSelectItem"
      >
        <nuxt-icon
          size="20"
          :name="show ? 'mdi:chevron-up' : 'mdi:chevron-down'"
          :class="iconClass"
        />
      </base-btn>
    </div>
    <div
      v-if="withDivider"
      class="divider !my-0"
      :class="dark ? 'divider-light' : 'divider-dark'"
    />
    <div>
      <slot name="subTitle">
        <div>
          {{ subTitle }}
        </div>
      </slot>
    </div>
    <div :class="mergedContentClass">
      <base-transitions-expand>
        <div v-show="show" :class="expandedClass">
          <slot />
        </div>
      </base-transitions-expand>
    </div>
  </div>
</template>

<script setup>
  const show = defineModel("show", {
    type: Boolean,
    default: false,
  });

  const emit = defineEmits(["update:isSelected", "showHeader"]);

  const props = defineProps({
    title: {
      type: String,
      default: "",
    },
    subTitle: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    dark: {
      type: Boolean,
      default: true,
    },
    withDivider: {
      type: Boolean,
      default: false,
    },
    showIcon: {
      type: Boolean,
      default: false,
    },
    // arrowColor: {
    //   type: String,
    //   default: "primary",
    // },
    titleClass: {
      type: String,
      default: "",
    },
    contentClass: {
      type: String,
      default: "",
    },
    isSelected: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    expandedClass: {
      type: String,
      default: "py-2",
    },
    /**
     *
     */
    iconClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    btnClass: {
      type: String,
      default: "",
    },
  });

  const mergedTitleClass = computed(() =>
    twMerge(
      "card-title text-16 cursor-pointer flex justify-between items-center",
      props.titleClass,
    ),
  );

  const showAndSelectItem = () => {
    show.value = !show.value;
    emit("update:isSelected", !props.isSelected);
  };

  const mergedContentClass = computed(() =>
    twMerge("card-body p-0", props.contentClass),
  );

  const showCard = () => {
    show.value = !show.value;
    emit("showHeader");
  };
</script>
