<template>
  <base-row :id="id" v-bind="getRow">
    <slot :id="id" :name="getFormTopSlot()" />
    <template
      v-for="(obj, i) in flatCombinedArraySorted"
      :key="`${obj.key}-${i}-${obj.schema.hidden}`"
    >
      <base-col
        v-if="!obj.schema.hidden"
        v-bind="getGridAttributes(obj)"
        :class="[getClassName(obj), obj.schema.colClass || '']"
        :draggable="obj.schema.drag"
      >
        <slot :name="getTypeTopSlot(obj)" v-bind="{ obj, i, id }" />
        <slot :name="getKeyTopSlot(obj)" v-bind="{ obj, i, id }" />
        <slot :name="getTypeItemSlot(obj)" v-bind="{ obj, i, id }">
          <slot :name="getKeyItemSlot(obj)" v-bind="{ obj, i, id }">
            <component
              :is="obj.schema.type"
              v-bind="obj.schema"
              v-model:[searchInputSync(obj)]="obj.schema.searchInput"
              :type="checkExtensionType(obj)"
              :obj="obj"
              :modelValue="obj.value"
              @update:modelValue="onInput($event, obj)"
              @focus="onEvent($event, obj)"
              @blur="onEvent($event, obj)"
              @[suspendClickAppend(obj)]="onEvent($event, obj, 'append')"
              @click:append-outer="onEvent($event, obj, 'append-outer')"
              @click:prepend="onEvent($event, obj, 'prepend')"
              @click:prepend-inner="onEvent($event, obj, 'prepend-inner')"
              @click:clear="onEvent($event, obj, 'clear')"
              @click:hour="onEvent({ type: 'click' }, obj, 'hour')"
              @click:minute="onEvent({ type: 'click' }, obj, 'minute')"
              @click:second="onEvent({ type: 'click' }, obj, 'second')"
              @btnClick="$emit('btnClick')"
            >
              <template v-for="s in getInjectedScopedSlots(id, obj)" #[s]>
                <slot
                  :name="getKeyInjectSlot(obj, s)"
                  v-bind="{ id, obj, i }"
                />
              </template>
            </component>
          </slot>
        </slot>

        <slot :name="getTypeBottomSlot(obj)" v-bind="{ obj, i, id }" />
        <slot :name="getKeyBottomSlot(obj)" v-bind="{ obj, i, id }" />
      </base-col>

      <div v-if="obj.schema.spacer" :key="`s-${i}`" class="flex-1" />
    </template>
    <slot :id="id" :name="getFormBottomSlot()" />
  </base-row>
</template>

<script setup>
  import { orderBy, get, isString, isPlainObject, isNumber } from "lodash-es";

  const emit = defineEmits(["updateSchema", "btnClick"]);

  // --- Props & Emits ---
  const props = defineProps({
    id: { type: String, default: "form-base" },
    row: { type: Object, default: undefined },
    col: { type: [Object, Number, String], default: undefined },
    flex: { type: [Object, Number, String], default: undefined },
    modelValue: { type: [Object, Array], default: () => null },
    model: { type: [Object, Array], default: () => ({}) },
    schema: { type: [Object, Array], default: () => ({}) },
  });

  // --- State ---
  const flatCombinedArray = ref([]);

  // --- Computed ---
  const getRow = computed(() => props.row || { noGutters: true });

  const flatCombinedArraySorted = computed(() =>
    orderBy(flatCombinedArray.value, ["schema.sort"], ["ASC"]),
  );

  // --- Watch schema ---
  watch(
    () => props.schema,
    (newSchema) => {
      rebuildArrays(getValueIntern(), newSchema);
      emit("updateSchema", newSchema);
    },
  );

  // --- Helpers used in template ---
  const checkExtensionType = (obj) => {
    return obj.schema.ext || obj.schema.type;
  };

  const suspendClickAppend = (obj) => {
    return /(select|combobox|autocomplete)/.test(obj.schema.type)
      ? ""
      : "click:append";
  };

  const searchInputSync = (obj) => {
    return typeof obj.schema.searchInput !== "undefined" ? "search-input" : "";
  };

  // --- Value handling ---
  const onInput = (value, obj) => {
    value = value === undefined || value === "" ? null : value;
    if (obj.schema.type === "number") value = Number(value);
    setObjectByPath(getValueIntern(), obj.key, value);
  };

  const onEvent = (event, obj, tag) => {
    return { event, obj, tag };
  };

  // --- Slots/Class helpers ---
  const getFormTopSlot = () => {
    return `slot-top-${props.id}`;
  };

  const getFormBottomSlot = () => {
    return `slot-bottom-${props.id}`;
  };

  const getKeyInjectSlot = (obj, inject) => {
    return `slot-inject-${inject}-key-${props.id}-${obj.key.replace(/\./g, "-")}`;
  };

  const getKeyTopSlot = (obj) => {
    return `slot-top-key-${props.id}-${obj.key.replace(/\./g, "-")}`;
  };

  const getKeyItemSlot = (obj) => {
    return `slot-item-key-${props.id}-${obj.key.replace(/\./g, "-")}`;
  };

  const getKeyBottomSlot = (obj) => {
    return `slot-bottom-key-${props.id}-${obj.key.replace(/\./g, "-")}`;
  };

  const getTypeTopSlot = (obj) => {
    return `slot-top-type-${props.id}-${obj.schema.type}`;
  };

  const getTypeItemSlot = (obj) => {
    return `slot-item-type-${props.id}-${obj.schema.type}`;
  };

  const getTypeBottomSlot = (obj) => {
    return `slot-bottom-type-${props.id}-${obj.schema.type}`;
  };

  const getClassName = (obj) => {
    return `item type-${obj.schema.type} key-${obj.key.replace(/\./g, "-")}`;
  };

  const getGridAttributes = (obj) => {
    const colSchema = obj.schema.col || obj.schema.flex;
    const colAttr = props.col || props.flex || { cols: "auto" };

    const colObject = colSchema
      ? isPlainObject(colSchema)
        ? colSchema
        : isNumber(colSchema) || isString(colSchema)
          ? { cols: colSchema }
          : { cols: "auto" }
      : isPlainObject(colAttr)
        ? colAttr
        : isNumber(colAttr) || isString(colAttr)
          ? { cols: colAttr }
          : { cols: "auto" };

    return colObject;
  };

  // --- Utility ---
  const setObjectByPath = (object, path, value) => {
    const parts = path.split(".");

    parts.forEach((p, ix) => {
      if (ix === parts.length - 1) object[p] = value;
      object = object[p];
    });
  };

  const getInjectedScopedSlots = (id, obj) => {
    return Object.keys(useSlots())
      .filter(
        (s) =>
          s.includes(`${id}-${obj.key.replace(/\./g, "-")}`) &&
          s.includes("slot-inject"),
      )
      .map((i) => i.split("-")[2]); // extract inject name
  };

  const getValueIntern = () => {
    return props.model || props.modelValue;
  };

  // --- Dummy rebuild (simplified) ---
  const rebuildArrays = (data, schema) => {
    flatCombinedArray.value = Object.keys(schema).map((key) => ({
      key,
      value: get(data, key, null),
      schema: schema[key],
    }));
  };

  // --- Lifecycle ---
  onMounted(() => {
    rebuildArrays(getValueIntern(), props.schema);
  });
</script>
