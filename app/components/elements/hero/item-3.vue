<template>
  <div
    class="flex flex-col gap-3 sm:flex-row md:items-center md:justify-between"
  >
    <div
      class="flex flex-col gap-2 px-6 sm:pb-20 md:gap-7 md:pb-20 md:pr-32 md:pt-20 lg:pr-[200px]"
    >
      <p
        class="pt-4 text-center text-20 font-black text-primary md:text-right md:text-32"
      >
        اینجا فرصت‌های شغلی <br />
        بـی‌پایانـی در انـتـظارتــه!
      </p>
      <p
        class="text-center text-14 leading-32 text-dark-gray md:max-w-[400px] md:pl-0 md:pr-0 md:text-right md:text-16 md:font-bold"
      >
        با عضویت در ویانا فریلنسر، از مهارت‌های خود درآمد داشته باشید و فرصت‌های
        شغلی جذاب کشف کنید. آینده شغلی‌تان اینجاست!
      </p>
      <div class="flex flex-row justify-center gap-3 md:justify-start md:gap-7">
        <base-btn
          to="/#"
          variant="text"
          class="bg-primary text-14 font-normal text-white md:w-[158px]"
          >ثبت‌نام رایگان</base-btn
        >
        <base-btn
          to="/#"
          variant="text"
          class="px border-2 border-primary bg-transparent font-normal text-primary sm:text-14 md:w-[158px]"
          >جستجوی پروژه
        </base-btn>
      </div>
    </div>
    <base-img
      src="/svg/img-banner.svg"
      max-height="405px"
      contain
      class="mt-auto h-full sm:-translate-x-[18%]"
    />
  </div>
</template>

<script setup></script>

<style scoped lang="scss"></style>
