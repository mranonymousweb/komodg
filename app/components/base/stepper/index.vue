<template>
  <div v-if="steps.length" class="base-stepper relative">
    <div
      v-if="loading"
      class="loading-overlay white-bg absolute left-0 top-0 z-10 flex h-full w-full items-start justify-center pt-16"
    >
      <v-progress-circular indeterminate color="var(--primary)" />
    </div>
    <component
      v-if="stepperElement"
      :is="stepperElement"
      v-bind="stepperAttrs"
      :step="step"
      :stepIcons="stepIcons"
      :stepTitles="stepTitles"
    />

    <!-- TODO: convert to dynamic element -->
    <!-- <div class="text-center mb-6">
        <p v-if="currentStep.title" class="font-bold mb-2 md:text">
          {{ currentStep.title }}
        </p>
        <small
          v-if="currentStep.desc"
          class="xs-text dark-gray-text font-bold"
        >
          {{ currentStep.desc }}
        </small>
      </div> -->

    <form-container ref="formRef" :key="step" class="my-10">
      <component
        :is="currentStep.component"
        :step="step"
        v-bind="currentStep.componentAttrs"
        :modelValue="
          currentStep.modelKey ? vModel[currentStep.modelKey] : vModel
        "
        @update:modelValue="updateModel"
      />
    </form-container>

    <base-row v-if="!currentStep.hideButtons" noGutters justify="space-between">
      <base-col cols="12" sm="auto" class="my-1">
        <base-btn
          v-if="step > 1 || currentStep.prevIf?.()"
          variant="outlined"
          color="primary"
          size="large"
          block
          class="rounded-12 px-16"
          v-bind="currentStep.prevAttrs"
          @click="previousStep"
        >
          {{ currentStep.prevText || defaultPrevText }}
        </base-btn>
      </base-col>

      <base-col cols="12" sm="auto" class="my-1">
        <base-btn
          v-if="step < steps.length || currentStep.nextIf?.()"
          variant="flat"
          color="primary"
          size="large"
          block
          class="rounded-12 px-16 text-white"
          v-bind="currentStep.nextAttrs"
          @click="nextStep"
        >
          {{ currentStep.nextText || defaultNextText }}
        </base-btn>
      </base-col>
    </base-row>
  </div>
</template>

<script setup>
  /**
   * @typedef {Object} Step
   * @property {string} title             - The title of the step
   * @property {string} desc              - The subtitle/description of the step
   * @property {string} component         - The component name to render for this step
   * @property {string} activeIcon        - The active icon name to render for this step
   * @property {string} inactiveIcon      - The inactive icon name to render for this step
   * @property {string} title             - The title of the step
   * @property {string} [modelKey]        - v-model key inside the main object otherwise it pass the whole v-model object (optional)
   * @property {string} [hideButtons]     - hide default buttons (optional)
   * @property {string} [prevText]        - Custom text for the previous button (optional)
   * @property {string} [nextText]        - Custom text for the next button (optional)
   * @property {Object} [prevAttrs]       - Additional attributes for the previous button (optional)
   * @property {Object} [nextAttrs]       - Additional attributes for the next button (optional)
   * @property {Function} [prevIf]        - Function that determines if previous button should show (optional)
   * @property {Function} [nextIf]        - Function that determines if next button should show (optional)
   * @property {Object} [componentAttrs]  - Additional attributes for the component (optional)
   */

  /**
   * @prop {Object} vModel - The form model data that will be passed to step components
   */
  const vModel = defineModel({ type: Object, required: true });
  const step = defineModel("step", { type: Number, default: 1 });

  const emit = defineEmits(["previousStep", "nextStep"]);

  const props = defineProps({
    /**
     * Array of step configurations that define the stepper's content and behavior
     * @property {Step[]}
     */
    steps: {
      type: Array,
      required: true,
    },
    /**
     * The element/component to use for the stepper visualization
     * @property {string|Object}
     */
    stepperElement: {
      type: [String, Object, undefined],
      default: undefined,
    },
    /**
     * Additional attributes to pass to the stepper element
     * @property {Object}
     */
    stepperAttrs: {
      type: Object,
      default: () => ({}),
    },
    /**
     * Default text for the previous button when not specified in step config
     * @property {string}
     */
    defaultPrevText: {
      type: String,
      default: "بازگشت",
    },
    /**
     * Default text for the next button when not specified in step config
     * @property {string}
     */
    defaultNextText: {
      type: String,
      default: "مرحله بعد",
    },
    /**
     * Loading state for the stepper
     * @property {boolean}
     */
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const formRef = ref(null);

  const stepIcons = computed(() =>
    props.steps.map((step) => ({
      image1: step.activeIcon,
      image2: step.inactiveIcon,
    })),
  );

  const stepTitles = computed(() => props.steps.map((step) => step.title));

  const currentStep = computed(() => props.steps[step.value - 1]);

  provide("previousStep", () => previousStep());

  provide("nextStep", () => nextStep());

  const previousStep = async () => {
    emit("previousStep");
  };

  const nextStep = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    emit("nextStep");
  };

  const updateModel = (value) => {
    vModel.value = {
      ...vModel.value,
      ...(currentStep.value.modelKey
        ? { [currentStep.value.modelKey]: value }
        : value),
    };
  };
</script>

<style lang="scss" scoped>
  .base-stepper {
    .loading-overlay {
      opacity: 0.7;
    }
  }
</style>
