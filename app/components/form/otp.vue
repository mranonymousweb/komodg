<template>
  <form-input
    :modelValue="otp"
    :rules="rules"
    :label="label"
    :labelClass="labelClass"
    :required="$attrs.required"
  >
    <div
      id="otp-form"
      class="flex flex-row-reverse justify-center gap-5 sm:gap-6"
    >
      <input
        v-for="(digit, index) in otp"
        :key="index"
        type="text"
        maxlength="1"
        :class="inputClass"
        :value="digit"
        @input="handleInput(index, $event.target.value)"
        @keydown="handleKeyDown($event, index)"
        @focus="handleFocus($event.target)"
        @paste="handlePaste($event)"
      />
    </div>
  </form-input>
</template>

<script setup>
  const otp = defineModel({
    type: Array,
    default: () => Array(5).fill(""),
  });

  // Replace props with defineProps
  defineProps({
    modelValue: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      default: "",
    },
    inputClass: {
      type: String,
      default: "",
    },
    rules: {
      type: Array,
      default: () => [rules.otp],
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
  });

  const handleKeyDown = (e, index) => {
    if (
      !/^[0-9]{1}$/.test(e.key) &&
      e.key !== "Backspace" &&
      e.key !== "Delete" &&
      e.key !== "Tab" &&
      !e.metaKey
    ) {
      e.preventDefault();
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      if (index > 0 && !otp.value[index]) {
        otp.value.splice(index - 1, 1, "");
        const prevInput =
          document.querySelectorAll("#otp-form input")[index - 1];

        if (prevInput) prevInput.focus();
      } else otp.value.splice(index, 1, "");

      otp.value = [...otp.value];
    }
  };

  const handleInput = (index, value) => {
    otp.value.splice(index, 1, value);
    otp.value = [...otp.value];
    if (value && index < otp.value.length - 1) {
      const nextInput = document.querySelectorAll("#otp-form input")[index + 1];
      if (nextInput) nextInput.focus();
    }
  };

  const handleFocus = (target) => {
    target.select();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text");

    if (!new RegExp(`^[0-9]{${otp.value.length}}$`).test(text)) {
      return;
    }

    otp.value = text.split("");
  };

  onMounted(() => {
    otp.value = Array(5).fill("");
  });
</script>
