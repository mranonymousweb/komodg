<template>
  <div>
    <div
      class="filter-sidebar-overlay fixed left-0 left-[0] top-0 top-[0] z-[1000] z-[16] h-screen w-full bg-[#00000080]"
      :class="vModel ? 'block' : 'hidden'"
    />
    <div
      class="gi-shop-sidebar gi-filter-sidebar fixed left-0 left-[0] top-0 top-[0] z-[1000] z-[16] h-screen w-[300px] overflow-auto bg-[#fff] p-[0] transition-all duration-[0.3s] ease-in-out"
      :class="vModel ? 'translate-x-0' : 'translate-x-[-100%]'"
    >
      <div
        class="sidebar-filter-title flex flex-row items-center justify-between bg-[#f8f8fb] p-[15px]"
      >
        <h5
          class="font-manrope m-[0] text-[20px] font-bold leading-[1.2] tracking-[0.01rem]"
          >Filters</h5
        >
        <base-btn
          class="filter-close ml-[15px] !min-h-0 !p-0 text-[24px] leading-[1] text-[#ff8585]"
          variant="text"
          @click="vModel = !vModel"
          >×</base-btn
        >
      </div>
      <div id="shop_sidebar">
        <div
          class="gi-sidebar-wrap rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
        >
          <!-- Sidebar Category Block -->
          <div class="gi-sidebar-block mb-[15px]">
            <div
              class="gi-sb-title border-b-[1px] border-solid border-[#eee] pb-[15px]"
            >
              <h3
                class="gi-sidebar-title font-Poppins relative flex w-full justify-between text-[17px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966]"
                >Category</h3
              >
            </div>
            <div class="gi-sb-block-content mt-[15px]">
              <ul>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                      checked
                    />
                    <a
                      href="javascript:void(0)"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                    >
                      <span class="flex"
                        ><i
                          class="fi-rr-cupcake mr-[7px] h-[20px] w-[20px] text-[17px]"
                        />Dairy & Bakery</span
                      >
                    </a>
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="javascript:void(0)"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                    >
                      <span class="flex"
                        ><i
                          class="fi fi-rs-apple-whole mr-[7px] h-[20px] w-[20px] text-[17px]"
                        />Fruits & Vegetable</span
                      >
                    </a>
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="javascript:void(0)"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                    >
                      <span class="flex"
                        ><i
                          class="fi fi-rr-popcorn mr-[7px] h-[20px] w-[20px] text-[17px]"
                        />Snack & Spice</span
                      >
                    </a>
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="javascript:void(0)"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                    >
                      <span class="flex"
                        ><i
                          class="fi fi-rr-drink-alt mr-[7px] h-[20px] w-[20px] text-[17px]"
                        />Juice & Drinks</span
                      >
                    </a>
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!-- Sidebar Weight Block -->
          <div class="gi-sidebar-block mb-[15px]">
            <div
              class="gi-sb-title border-b-[1px] border-solid border-[#eee] pb-[15px]"
            >
              <h3
                class="gi-sidebar-title font-Poppins relative flex w-full justify-between text-[17px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966]"
                >Weight</h3
              >
            </div>
            <div class="gi-sb-block-content mt-[15px]">
              <ul>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                      checked
                    />
                    <a
                      href="#"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                      >500gm Pack</a
                    >
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="#"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                      >1kg Pack</a
                    >
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="#"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                      >2kg Pack</a
                    >
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="#"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                      >5kg Pack</a
                    >
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li>
                  <div
                    class="gi-sidebar-block-item relative flex flex-row py-[15px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="h-[calc(100% - 5px)] absolute top-[50%] z-[9] w-full translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <a
                      href="#"
                      class="mt-[0] flex w-full cursor-pointer justify-between pl-[30px] text-[14px] font-normal capitalize leading-[20px] text-[#777]"
                      >10kg Pack</a
                    >
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[18px] w-[18px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] transition-all duration-[300ms]"
                    />
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!-- Sidebar Color item -->
          <div
            class="gi-sidebar-block color-block gi-sidebar-block-clr mb-[15px]"
          >
            <div
              class="gi-sb-title border-b-[1px] border-solid border-[#eee] pb-[15px]"
            >
              <h3
                class="gi-sidebar-title font-Poppins relative flex w-full justify-between text-[17px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966]"
                >Color</h3
              >
            </div>
            <div class="gi-sb-block-content mt-[20px]">
              <ul class="flex w-full flex-row flex-wrap">
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="active mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
                <li class="mr-[10px]">
                  <div
                    class="gi-sidebar-block-item relative flex flex-row border-[0] py-[5px]"
                  >
                    <input
                      type="checkbox"
                      value=""
                      class="absolute left-[0] top-[50%] z-[9] h-[20px] w-[20px] translate-y-[-50%] cursor-pointer opacity-[0]"
                    />
                    <span
                      class="gi-clr-block h-[22px] w-[22px] cursor-pointer rounded-[50%] bg-transparent tracking-[0.02rem] opacity-[0.7] transition-all duration-[0.3s] ease-in-out"
                    />
                    <span
                      class="checked linear absolute left-[0] top-[50%] h-[20px] w-[20px] translate-y-[-50%] overflow-hidden rounded-[5px] border-[0] bg-transparent transition-all duration-[300ms]"
                    />
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!-- Sidebar Price Block -->
          <div class="gi-sidebar-block mb-[15px]">
            <div
              class="gi-sb-title border-b-[1px] border-solid border-[#eee] pb-[15px]"
            >
              <h3
                class="gi-sidebar-title font-Poppins relative flex w-full justify-between text-[17px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966]"
                >Price</h3
              >
            </div>
            <div
              class="gi-sb-block-content gi-price-range-slider es-price-slider mt-[20px]"
            >
              <div class="gi-price-filter flex flex-col justify-between">
                <div
                  class="gi-price-input mb-[15px] flex items-center justify-center rounded-[5px] bg-[#f8f8fb] p-[10px]"
                >
                  <label
                    class="filter__label flex flex-col items-center justify-center text-[14px] text-[#777]"
                  >
                    From
                    <input
                      type="text"
                      class="filter__input h-[30px] max-w-[48px] rounded-[5px] border-[0] bg-[#fff] p-[0] text-center text-[14px] leading-[30px] text-[#777] outline-[0]"
                    />
                  </label>
                  <span
                    class="gi-price-divider relative mx-[10px] h-[1px] w-[10px] border-b-[1px] border-solid border-[#777]"
                  />
                  <label
                    class="filter__label flex flex-col items-center justify-center text-[14px] text-[#777]"
                  >
                    To<input
                      type="text"
                      class="filter__input h-[30px] max-w-[48px] rounded-[5px] border-[0] bg-[#fff] p-[0] text-center text-[14px] leading-[30px] text-[#777] outline-[0]"
                    />
                  </label>
                </div>
                <div
                  id="gi-sliderPrice"
                  class="filter__slider-price"
                  data-min="0"
                  data-max="250"
                  data-step="10"
                />
              </div>
            </div>
          </div>
          <!-- Sidebar tags -->
          <div class="gi-sidebar-block">
            <div
              class="gi-sb-title border-b-[1px] border-solid border-[#eee] pb-[15px]"
            >
              <h3
                class="gi-sidebar-title font-Poppins relative flex w-full justify-between text-[17px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966]"
                >Tags</h3
              >
            </div>
            <div class="gi-tag-block gi-sb-block-content mt-[15px]">
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Clothes</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Fruits</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Snacks</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Dairy</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Seafood</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Fastfood</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Toys</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >perfume</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >jewelry</a
              >
              <a
                href="shop-left-sidebar-col-3.html"
                class="gi-btn-2 my-[2px] inline-flex flex-row flex-wrap rounded-[5px] bg-[#5caf90] px-[8px] py-[3px] text-center text-[13px] font-light capitalize tracking-[0.02rem] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
                >Bags</a
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  ///// props/emits /////

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
