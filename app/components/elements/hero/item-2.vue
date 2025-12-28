<template>
  <div class="hero-2 flex flex-col justify-between bg-icy-blue md:flex-row">
    <div class="flex flex-col items-center md:w-4/5 md:items-start">
      <div class="w-full md:relative md:top-[100px] md:pr-16 lg:top-[168px]">
        <p
          class="text-center text-20 font-black text-primary md:text-right md:text-5xl"
          >فریلنسر هستی؟</p
        >
        <p class="mt-4 text-center text-14 md:mt-6 md:text-right md:text-16"
          >اینجا می‌تونی پروژه مورد نظر خودت رو</p
        >
        <div
          class="mt-4 flex w-full flex-col items-center justify-center gap-4 md:mt-6 md:items-start md:justify-start md:gap-4 lg:flex-row"
        >
          <p class="text-14 md:text-16">
            بین
            <strong class="text-[40px] font-black text-tomato-red">
              ۲۰،۰۰۰+
            </strong>
            پروژه
          </p>
          <p class="text-14 md:text-16">
            از<strong class="text-[40px] font-black text-yellow">۶۵</strong>
            کشور
          </p>
          <p class="text-14 md:text-16">
            و <strong class="text-green text-[40px] font-black">۵</strong> سایت
            ایرانی و خارجی
          </p>
        </div>
        <p class="mt-4 text-center text-14 md:mt-6 md:text-right md:text-16"
          >انتخاب کنی و درآمد داشته باشی!
        </p>
        <!-- input search -->
        <form-text-field
          v-model="searchQuery"
          placeholder="جستجو در پروژه ها"
          backgroundColor="#fff"
          :focus="true"
          variant="filled"
          density="compact"
          rounded="8px"
          class="search-input-freelancer mt-6 h-[48px] rounded-12 px-3 py-3"
          iconColor="primary"
          iconSize="2xl"
          appendIcon="mdi-magnify"
        />
      </div>
    </div>
    <base-img
      width="100%"
      height="100%"
      class="md:-translate-x-[18%]"
      src="/img/Isolation_Mode.png"
    />
  </div>
</template>

<script setup>
  // const searchQuery = ref("");
</script>

<style lang="scss">
  .hero-2 {
    .search-input-freelancer {
      .form-text-field-input input {
        background-color: white !important;
      }
    }
  }
</style>

<style scoped lang="scss">
  .search-container {
    max-width: 400px;
    margin: 0 auto;
  }
</style>
