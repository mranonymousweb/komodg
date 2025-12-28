<template>
  <div
    :class="[
      cols &&
        (cols === 'auto' ? 'w-auto' : cols < 12 ? `w-${cols}/12` : `w-full`),
      xs &&
        (xs === 'auto' ? 'xs:w-auto' : xs < 12 ? `xs:w-${xs}/12` : `xs:w-full`),
      sm &&
        (sm === 'auto' ? 'sm:w-auto' : sm < 12 ? `sm:w-${sm}/12` : `sm:w-full`),
      md &&
        (md === 'auto' ? 'md:w-auto' : md < 12 ? `md:w-${md}/12` : `md:w-full`),
      lg &&
        (lg === 'auto' ? 'lg:w-auto' : lg < 12 ? `lg:w-${lg}/12` : `lg:w-full`),
      xl &&
        (xl === 'auto' ? 'xl:w-auto' : xl < 12 ? `xl:w-${xl}/12` : `xl:w-full`),
      // offset && ml-${(offset / 12) * 100}%,
      order &&
        (order === 'first'
          ? 'order-first'
          : order === 'last'
            ? 'order-last'
            : `order-${order}`),
      orderXs &&
        (orderXs === 'first'
          ? 'xs:order-first'
          : orderXs === 'last'
            ? 'xs:order-last'
            : `xs:order-${orderXs}`),
      orderSm &&
        (orderSm === 'first'
          ? 'sm:order-first'
          : orderSm === 'last'
            ? 'sm:order-last'
            : `sm:order-${orderSm}`),
      orderMd &&
        (orderMd === 'first'
          ? 'md:order-first'
          : orderMd === 'last'
            ? 'md:order-last'
            : `md:order-${orderMd}`),
      orderLg &&
        (orderLg === 'first'
          ? 'lg:order-first'
          : orderLg === 'last'
            ? 'lg:order-last'
            : `lg:order-${orderLg}`),
      orderXl &&
        (orderXl === 'first'
          ? 'xl:order-first'
          : orderXl === 'last'
            ? 'xl:order-last'
            : `xl:order-${orderXl}`),
    ]"
  >
    <slot />
  </div>
</template>

<script setup>
  import { colsValidator, orderValidator } from "@/constants/validators";

  defineProps({
    cols: {
      type: [Number, String],
      default: 12,
      validator: colsValidator,
    },
    xs: {
      type: [Number, String],
      default: "",
      validator: colsValidator,
    },
    sm: {
      type: [Number, String],
      default: "",
      validator: colsValidator,
    },
    md: {
      type: [Number, String],
      default: "",
      validator: colsValidator,
    },
    lg: {
      type: [Number, String],
      default: "",
      validator: colsValidator,
    },
    xl: {
      type: [Number, String],
      default: "",
      validator: colsValidator,
    },
    // offset: {
    //   type: [Number, String],
    //   default: 0,
    //   validator: (val) => val >= 0 && val <= 11,
    // },
    order: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
    orderXs: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
    orderSm: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
    orderMd: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
    orderLg: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
    orderXl: {
      type: [Number, String],
      default: null,
      validator: orderValidator,
    },
  });
</script>
