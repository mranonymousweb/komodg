<template>
  <form-input
    :modelValue="validUploadedFiles"
    :rules="[Constants.rules.array_of_strings, ...rules]"
    :required="required"
    :label="label"
    :labelClass="labelClass"
    class="form-text-field"
  >
    <div>
      <base-row noGutters>
        <base-col cols="12">
          <base-row>
            <base-col lg="2" md="3" cols="6">
              <base-aspect :aspect-ratio="1 / 1">
                <base-btn
                  type="button"
                  variant="text"
                  class="group flex h-full w-full cursor-pointer items-center justify-center rounded-10 !border-2 !border-dashed !border-primary bg-transparent hover:!border-primary focus-visible:!border-solid focus-visible:!border-black focus-visible:shadow-[0_0_0_3px_black] focus-visible:outline-none"
                  @click="triggerFileUpload"
                >
                  <nuxt-icon
                    name="mdi-file-image-plus-outline"
                    class="text-primary"
                    size="30px"
                  />
                </base-btn>
              </base-aspect>
            </base-col>
            <base-col
              v-for="(file, index) in files"
              :key="index"
              lg="2"
              md="3"
              xs="6"
              cols="6"
              class="relative"
            >
              <base-aspect
                :aspect-ratio="1 / 1"
                class="h-full w-full overflow-hidden rounded-lg"
              >
                <img
                  v-if="!file.loading"
                  :src="
                    isImage(file.url || file)
                      ? file.url || file
                      : '/svg/files.svg'
                  "
                  class="h-full w-full object-cover"
                  alt="Uploaded image"
                  cover
                  :aspect-ratio="1 / 1"
                />

                <base-aspect
                  v-if="file.loading"
                  class="relative"
                  :aspect-ratio="1 / 1"
                >
                  <div
                    class="absolute flex h-full w-full items-center justify-center rounded-12 bg-black/50"
                  >
                    <div
                      class="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent"
                    />
                  </div>
                </base-aspect>

                <button
                  class="border-coral-red text-coral-red absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white"
                  @click="removeFile(index)"
                >
                  <nuxt-icon name="mdi-close" size="20px" />
                </button>
              </base-aspect>
            </base-col>
          </base-row>
        </base-col>
      </base-row>
      <input
        ref="selectFileInput"
        type="file"
        class="hidden"
        :accept="accept.join(',')"
        @change="handleFileUpload"
      />
    </div>
  </form-input>
</template>

<script setup>
  import { useMediaApi } from "@/composables/models/media/api";
  import Constants from "@/constants/global-constants";

  const files = defineModel({
    type: Array,
    default: () => [],
  });

  const props = defineProps({
    rules: {
      type: Array,
      default: () => [],
    },
    required: Boolean,
    label: {
      type: String,
      default: "",
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
    accept: {
      type: Array,
      default: () => {
        return ["image/*"];
      },
    },
    maxSize: {
      type: Number,
      default: 5,
    },
    maxFiles: {
      type: Number,
      default: 5,
    },
  });

  const selectFileInput = ref(null);
  const { uploadMedia } = useMediaApi();

  const validUploadedFiles = computed(() => {
    return files.value?.filter((f) => typeof f === "string");
  });

  const triggerFileUpload = () => {
    selectFileInput.value?.click();
  };

  const isImage = (fileInput = "") => {
    const fileUrl =
      typeof fileInput === "string" ? fileInput : fileInput.url || "";

    const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"];

    return imageExtensions.some((ext) => fileUrl.toLowerCase().includes(ext));
  };

  const isValidFileType = (file) => {
    const acceptedTypes = Array.isArray(props.accept)
      ? props.accept
      : String(props.accept)
          .split(",")
          .map((type) => type.trim());

    return acceptedTypes.some((type) => {
      if (type.endsWith("/*")) {
        return file.type.startsWith(type.replace("/*", "/"));
      }

      if (type.startsWith(".")) {
        return file.name?.toLowerCase().endsWith(type.toLowerCase());
      }

      return file.type === type;
    });
  };

  const handleFileUpload = async (e) => {
    const selected = Array.from(e.target.files);
    if (!selected.length) return;

    if (
      props.maxFiles &&
      selected.length + validUploadedFiles.value.length > props.maxFiles
    ) {
      showErrorMessage(
        `حداکثر تعداد مجاز فایل‌ها: ${props.maxFiles} عدد می‌باشد`,
      );

      return;
    }

    for (const f of selected) {
      if (!isValidFileType(f)) {
        showErrorMessage(
          `نوع فایل مجاز نیست. لطفاً فقط فایل‌های ${props.accept} انتخاب کنید.`,
        );
        continue;
      }

      if (props.maxSize && f.size > props.maxSize * 1024 * 1024) {
        showErrorMessage(
          `فایل ${f.name} از حد مجاز (${props.maxSize} مگابایت) بیشتر است.`,
        );
        continue;
      }

      const tempId = Date.now() + Math.random();

      const preview = URL.createObjectURL(f);

      const newFile = {
        id: tempId,
        file: f,
        preview,
        loading: true,
      };

      files.value = [...files.value, newFile];

      try {
        const response = await uploadMedia(f);

        files.value = files.value.map((file) =>
          file.id === tempId ? response.data?.url : file,
        );
      } catch (error) {
        files.value = files.value.filter((file) => file.id !== tempId);
        showErrorMessage(error);
      }
    }
  };

  const removeFile = (index) => {
    files.value = files.value.filter((_, fileIndex) => fileIndex !== index);
  };
</script>
