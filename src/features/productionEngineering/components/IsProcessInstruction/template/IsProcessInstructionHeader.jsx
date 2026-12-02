import React, { useState } from 'react';
import { FaCheck, FaClipboardList, FaHashtag } from 'react-icons/fa';
import { FiBell, FiCalendar, FiSearch } from 'react-icons/fi';
import { MdEngineering, MdNoteAdd } from 'react-icons/md';

import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from '@headlessui/react';
import { FaXmark } from 'react-icons/fa6';
import { TbFilter2Search, TbReport } from 'react-icons/tb';
import { Tooltip } from 'react-tooltip';

function IsProcessInstructionHeader({
  instruction,
  filter,
  setFilter,
  canCreate,
  openCreate,
  company,
  hasDepartmentFilterAccess,
  setSelectedCompanyId,
  counts,
  totalCount,
}) {
  const resetSigns = {
    isCreatorSigned: null,
    isApproverSigned: null,
    isManagerSigned: null,
  };
  const [openFilterMobile, setOpenFilterMobile] = useState(false);

  return (
    <div className="w-full print:hidden">
      {/* Title & Deatails */}
      <div className="mx-2 mt-1 flex items-center justify-between border-b border-white/30 pb-2">
        {/* Title */}
        <div className="flex w-full items-center justify-between space-x-5 text-white md:flex md:w-fit md:items-center">
          <p className="4xl:size-12 hidden size-10 rounded-[10px] bg-[#e54c00] md:flex md:size-8 md:items-center md:justify-center">
            <span className="4xl:text-[30px] md:text-xl">
              <FaClipboardList />
            </span>
          </p>
          <p className="hidden w-3 opacity-0 max-md:block"></p>
          <p className="4xl:text-[25px] font-[Vazirmatn] text-xs font-semibold md:text-lg">
            دستورالعمل پارامترهای راه اندازی و تنظیم و کنترل فرایند I.S
          </p>
          <p className="block pt-1 text-xl md:hidden">
            <FiBell />
          </p>
        </div>
        {/* Details */}
        <div className="flex items-center space-x-5 pl-5 text-white max-md:hidden">
          <p className="flex space-x-1 text-[12px]">
            <span className="text-[17px] text-[#d84f15]">
              <FiCalendar />
            </span>
            <span className="font-[SamimBold] text-[12px]">تاریخ ویرایش :</span>
            <span className="font-[AvenirLTProMedium] text-[12px]">
              1401/10/18
            </span>
          </p>
          <p className="space-x-1 text-[12px]">
            <span className="font-[SamimBold]">شماره ویرایش :</span>
            <span className="font-[AvenirLTProMedium]">03</span>
          </p>
          <p className="space-x-1 text-[12px]">
            <span className="font-[SamimBold]">کد سند :</span>
            <span className="font-[AvenirLTProMedium]">W0505</span>
          </p>
        </div>
      </div>
      {/* Add Reports & Excel */}
      <div className="4xl:my-3 mx-2 mt-1 hidden items-center justify-between md:flex 2xl:my-2">
        <div className="flex items-center text-white">
          <button
            onClick={openCreate}
            className={`group flex items-center justify-center gap-2 rounded-xl py-2 font-[Samim] md:px-3 2xl:px-4 ${
              canCreate
                ? 'cursor-pointer bg-white/10 hover:bg-white/15'
                : 'cursor-not-allowed bg-white/5 opacity-50'
            }`}
          >
            <p className="4xl:text-2xl relative cursor-pointer transition-all delay-150 duration-200 ease-in-out after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:bg-white/50 after:transition-all after:duration-700 after:ease-out hover:scale-105 hover:after:w-full md:text-sm">
              افزودن گزارش
            </p>
            <p className="4xl:text-[30px] text-[#d84f15] transition-all delay-150 duration-700 ease-in-out group-hover:rotate-360 md:text-lg 2xl:text-2xl">
              <MdNoteAdd />
            </p>
          </button>
        </div>
        <div className="4xl:mx-2 flex items-center space-x-2">
          {!hasDepartmentFilterAccess && (
            <div className="rounded-xl border border-white/10 text-[14px] font-semibold text-[Vazirmatn]">
              <Combobox
                immediate
                value={company?.selected}
                onChange={(value) => setSelectedCompanyId(value?.id ?? null)}
                onClose={() => company?.setSearch('')}
              >
                <div className="relative">
                  <ComboboxInput
                    displayValue={(c) => (c?.id ? c.name : '')}
                    onChange={(e) => company?.setSearch(e.target.value)}
                    placeholder="انتخاب  شرکت..."
                    autoComplete="off"
                    className="w-80 rounded-xl bg-white/5 p-3 font-[Vazirmatn] text-white outline-none placeholder:text-white/50"
                  />
                  <ComboboxButton className="absolute inset-y-0 left-0 px-3 text-white/70">
                    ▾
                  </ComboboxButton>
                </div>
                <ComboboxOptions
                  modal={false}
                  anchor="bottom"
                  className="no-scrollbar z-999 max-h-60 w-(--input-width) rounded-xl bg-black/95 p-1 shadow-lg ring-1 ring-white/10 [--anchor-gap:8px]"
                >
                  {company?.filtered?.length === 0 ? (
                    <div className="p-3 text-white/70">موردی پیدا نشد</div>
                  ) : (
                    company?.filtered?.map((c) => (
                      <ComboboxOption
                        key={c.id ?? 'empty'}
                        value={c}
                        className="cursor-pointer rounded-lg p-3 text-white data-focus:bg-white/10 data-selected:bg-white/15"
                      >
                        {c.name}
                      </ComboboxOption>
                    ))
                  )}
                </ComboboxOptions>
              </Combobox>
            </div>
          )}
        </div>
      </div>

      {/* data reports */}
      <div className="mt-1 hidden grid-cols-5 gap-2 space-x-2 md:mx-2 md:grid">
        {/* allReport */}
        <div
          onClick={() =>
            setFilter((f) => ({
              ...f,

              isCreatorSigned: null,
              isApproverSigned: null,
              isManagerSigned: null,
              page: 1,
            }))
          }
          className="flex cursor-pointer rounded-[10px] border border-[#be4615]/50 transition-all delay-100 duration-200 ease-in-out hover:scale-105 md:py-1 2xl:py-2"
        >
          <div className="4xl:p-3 4xl:text-[30px] my-auto p-2 md:p-2 md:text-[16px] 2xl:text-[18px]">
            <p className="4xl:size-15 flex size-11 items-center justify-center rounded-[10px] bg-[#be4615]/25 text-[#be4615] md:size-8 2xl:size-10">
              <FaHashtag />
            </p>
          </div>
          <p className="my-auto border-l-2 border-[#f35714]/70 md:h-10 2xl:h-13"></p>
          <div className="my-auto px-2">
            <p className="font-[AvenirLTProHeavy] font-extrabold text-white md:text-xl 2xl:text-2xl">
              {counts?.all}
            </p>
            <p className="4xl:text-xl text-white/60 md:text-sm 2xl:text-sm">
              کل گزارش ها
            </p>
          </div>
        </div>
        <div
          onClick={() =>
            setFilter((f) => ({
              ...f,
              ...resetSigns,
              isCreatorSigned: true,
              isApproverSigned: true,
              isManagerSigned: true,
              page: 1,
            }))
          }
          className="flex cursor-pointer rounded-[10px] border border-[#a6e3a1]/50 py-2 transition-all delay-100 duration-200 ease-in-out hover:scale-105 max-2xl:py-1"
        >
          <div className="5xl:p-3 5xl:text-[30px] my-auto p-2 text-[20px] max-lg:p-2 max-lg:text-[15px]">
            <p className="5xl:size-15 flex size-11 items-center justify-center rounded-[10px] bg-[#1e2625]/25 text-[#a6e3a1] max-2xl:size-8 max-lg:size-8">
              <FaCheck />
            </p>
          </div>
          <p className="my-auto h-13 border-l-2 border-[#a6e3a1] max-2xl:h-10"></p>
          <div className="my-auto px-2">
            <p className="font-[AvenirLTProHeavy] text-[25px] font-extrabold text-white">
              {counts?.confirmed}
            </p>
            <p className="5xl:text-[20px] text-[11px] text-white/60 max-2xl:text-[12px] max-lg:pb-2 max-lg:text-[10px]">
              فرم های تایید شده
            </p>
          </div>
        </div>
        <div
          onClick={() =>
            setFilter((f) => ({
              ...f,
              ...resetSigns,
              isCreatorSigned: false,
              isApproverSigned: false,
              isManagerSigned: false,
              page: 1,
            }))
          }
          className="flex cursor-pointer rounded-[10px] border border-red-500 py-2 transition-all delay-100 duration-200 ease-in-out hover:scale-105 max-2xl:py-1"
        >
          <div className="5xl:p-3 5xl:text-[30px] my-auto p-2 text-[20px] max-lg:p-2 max-lg:text-[15px]">
            <p className="flex size-11 items-center justify-center rounded-[10px] bg-[#251d26]/25 text-red-500 max-2xl:size-8 max-lg:size-8">
              <FaXmark />
            </p>
          </div>
          <p className="my-auto h-13 border-l-2 border-red-500 max-2xl:h-10"></p>
          <div className="my-auto px-2">
            <p className="font-[AvenirLTProHeavy] text-[25px] font-extrabold text-white">
              {counts?.producer}
            </p>
            <p className="5xl:text-[18px] text-[11px] text-white/60 max-2xl:text-center max-2xl:text-[10px] max-lg:pb-2 max-lg:text-[10px]">
              امضاء تهیه کننده
            </p>
          </div>
        </div>
        <div
          onClick={() =>
            setFilter((f) => ({
              ...f,
              ...resetSigns,
              isCreatorSigned: true,
              isApproverSigned: false,
              isManagerSigned: false,
              page: 1,
            }))
          }
          className="flex cursor-pointer rounded-[10px] border border-yellow-400 py-2 transition-all delay-100 duration-200 ease-in-out hover:scale-105 max-2xl:py-1"
        >
          <div className="5xl:p-3 5xl:text-[30px] my-auto p-2 text-[20px] max-lg:p-2 max-lg:text-[15px]">
            <p className="text-yellborder-yellow-400 flex size-11 items-center justify-center rounded-[10px] bg-[#251d26]/25 max-2xl:size-8 max-lg:size-8">
              <FaXmark />
            </p>
          </div>
          <p className="my-auto h-13 border-l-2 border-yellow-400 max-2xl:h-10"></p>
          <div className="my-auto px-2">
            <p className="font-[AvenirLTProHeavy] text-[25px] font-extrabold text-white">
              {counts?.verifier}
            </p>
            <p className="5xl:text-[18px] text-[11px] text-white/60 max-2xl:text-center max-2xl:text-[10px] max-lg:pb-2 max-lg:text-[10px]">
              امضاء تایید کننده
            </p>
          </div>
        </div>
        <div
          onClick={() =>
            setFilter((f) => ({
              ...f,
              ...resetSigns,
              isCreatorSigned: true,
              isApproverSigned: true,
              isManagerSigned: false,
              page: 1,
            }))
          }
          className="flex cursor-pointer rounded-[10px] border border-gray-600 py-2 transition-all delay-100 duration-200 ease-in-out hover:scale-105 max-2xl:py-1"
        >
          <div className="5xl:p-3 5xl:text-[30px] my-auto p-2 text-[20px] max-lg:p-2 max-lg:text-[15px]">
            <p className="5xl:size-15 text-graborder-gray-600 flex size-11 items-center justify-center rounded-[10px] bg-[#262627]/25 max-2xl:size-8 max-lg:size-8">
              <FaXmark />
            </p>
          </div>
          <p className="my-auto h-13 border-l-2 border-gray-600 max-2xl:h-10"></p>
          <div className="my-auto px-2">
            <p className="font-[AvenirLTProHeavy] text-[25px] font-extrabold text-white">
              {counts?.factory}
            </p>
            <p className="5xl:text-[16px] text-[11px] text-white/60 max-2xl:text-center max-2xl:text-[10px] max-lg:pb-2 max-lg:text-[10px]">
              امضاء مدیر کارخانه
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mx-2 mt-1 flex items-center justify-between max-md:hidden">
        <div className="col-span-4 flex items-center space-x-1 pr-5">
          <p className="text-[30px] text-[#e54c00]">
            <TbReport />
          </p>
          <p className="font-[SamimBold] text-[20px] text-white">
            لیست گزارشات
          </p>
        </div>
        <div className="relative col-span-2 flex items-center">
          <div className="relative">
            <input
              type="text"
              value={filter.search}
              placeholder="جستجو گزارش..."
              onChange={(e) => {
                setFilter((f) => ({ ...f, search: e.target.value, page: 1 }));
              }}
              className="4xl:py-3.5 4xl:placeholder:text-[20px] 4xl:w-[60vh] rounded-[10px] border border-white/20 bg-white/5 py-3 pr-2 placeholder:pr-2 placeholder:text-white/50 md:w-[30vh] md:text-xs 2xl:w-[50vh] 2xl:pr-2 2xl:text-sm"
            />
            <span
              data-tooltip-id="filter-tip"
              data-tooltip-content="فیلتر پیشرفته"
              className="absolute top-1/2 left-1 hidden -translate-y-1/2 cursor-pointer rounded-full p-2 text-lg transition-all delay-100 duration-150 hover:bg-white/10"
            >
              <TbFilter2Search />
            </span>

            <Tooltip
              id="filter-tip"
              place="top"
              positionStrategy="fixed"
              className="z-100! rounded-lg! bg-[#2a2a2a]! px-2! py-1! font-[Vazirmatn]! text-xs!"
            />
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="mx-2 mt-2 md:hidden">
        <div className="my-3 rounded-[10px] border border-[#3a35a0] bg-linear-to-l from-[#201c66] to-[#1d1952] p-2">
          {/* Logo & Title Mobile */}
          <div className="flex items-center space-x-2">
            <p className="rounded-[10px] bg-[#4f46e5] p-2">
              <MdEngineering />
            </p>
            <p className="text-[13px] font-bold">
              دستورالعمل پارامترهای راه اندازی و تنظیم و کنترل فرایند I.S
            </p>
          </div>
          {/* Details Report */}
          <div className="mt-2 grid grid-cols-3 gap-3">
            <p className="flex flex-col items-center justify-center rounded-[10px] bg-[#343181] py-2">
              <span className="text-[11px] font-bold text-[#5e7ef8]">
                کد سند
              </span>
              <span className="text-[] font-[AvenirLTProMedium]">W0505</span>
            </p>
            <p className="flex flex-col items-center justify-center rounded-[10px] bg-[#343181] py-2">
              <span className="text-[11px] font-bold text-[#5e7ef8]">
                شماره ویرایش
              </span>
              <span className="font-[AvenirLTProMedium]">03</span>
            </p>
            <p className="flex flex-col items-center justify-center rounded-[10px] bg-[#343181] py-2">
              <span className="text-[11px] font-bold text-[#5e7ef8]">
                تاریخ ویرایش
              </span>
              <span className="font-[AvenirLTProMedium]">1401/10/18</span>
            </p>
          </div>
        </div>
        {/* Search input */}
        <div className="relative my-2 grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <input
              type="text"
              value={filter.search}
              placeholder="جستجو در گزارش ها     ..."
              onChange={(e) => {
                setFilter((f) => ({ ...f, search: e.target.value, page: 1 }));
              }}
              className="h-10 w-full rounded-[10px] border border-white/10 bg-white/5 pr-8 font-[Vazirmatn] text-xs font-semibold"
            />
            <p className="absolute top-3 right-2 text-white/50">
              <FiSearch />
            </p>
          </div>
          <div
            onClick={openCreate}
            className={`col-span-1 flex h-10 items-center justify-center gap-1 rounded-xl border border-white/10 whitespace-nowrap ${
              canCreate
                ? 'cursor-pointer bg-white/10 hover:bg-white/15'
                : 'cursor-not-allowed bg-white/5 opacity-50'
            }`}
          >
            <p className="4xl:text-2xl relative cursor-pointer font-[Vazirmatn] text-[12px] font-semibold md:text-sm">
              افزودن گزارش
            </p>
            <p className="4xl:text-[30px] text-lg text-[#d84f15] md:text-lg 2xl:text-2xl">
              <MdNoteAdd />
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <p className="font-[AvenirLTProMedium]">{totalCount}</p>
            <p className="font-[Vazirmatn] text-sm font-semibold">
              گزارش یافت شد
            </p>
          </div>
          <div
            onClick={() => {
              setOpenFilterMobile(!openFilterMobile);
            }}
            className="relative pl-2 text-white/75"
          >
            <p>فیلتر</p>

            {openFilterMobile && (
              <div className="absolute top-1 left-11 flex flex-col justify-center space-y-2 rounded-[10px] border border-[#3a35a0] bg-linear-to-l from-[#201c66] to-[#1d1952] p-1.5 pr-1 whitespace-nowrap">
                <p
                  onClick={() =>
                    setFilter((f) => ({
                      ...f,
                      ...resetSigns,
                      isCreatorSigned: null,
                      isApproverSigned: null,
                      isManagerSigned: null,
                      page: 1,
                    }))
                  }
                  className={`ml-1 rounded-[10px]`}
                >
                  کل گزارشات
                </p>
                <p
                  onClick={() =>
                    setFilter((f) => ({
                      ...f,
                      ...resetSigns,
                      isCreatorSigned: true,
                      isApproverSigned: true,
                      isManagerSigned: true,
                      page: 1,
                    }))
                  }
                  className={`ml-1 rounded-[10px]`}
                >
                  گزارشات تایید شده
                </p>
                <p
                  onClick={() =>
                    setFilter((f) => ({
                      ...f,
                      ...resetSigns,
                      isCreatorSigned: false,
                      isApproverSigned: false,
                      isManagerSigned: false,
                      page: 1,
                    }))
                  }
                  className={`ml-1 rounded-[10px]`}
                >
                  امضاء تهیه کننده
                </p>
                <p
                  onClick={() =>
                    setFilter((f) => ({
                      ...f,
                      ...resetSigns,
                      isCreatorSigned: true,
                      isApproverSigned: false,
                      isManagerSigned: false,
                      page: 1,
                    }))
                  }
                  className={`ml-1 rounded-[10px]`}
                >
                  امضاء تایید کننده
                </p>
                <p
                  className={`ml-1 rounded-[10px]`}
                  onClick={() =>
                    setFilter((f) => ({
                      ...f,
                      ...resetSigns,
                      isCreatorSigned: true,
                      isApproverSigned: true,
                      isManagerSigned: false,
                      page: 1,
                    }))
                  }
                >
                  امضاء مدیر کارخانه
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default IsProcessInstructionHeader;
