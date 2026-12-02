import React, { useState } from 'react';

import { useGetCompanyLogo } from '../../../../../hooks/company/companiApi';
import { GrLinkNext, GrLinkPrevious } from 'react-icons/gr';
import { TiTick } from 'react-icons/ti';

function ShowFormIsProcessInstruction({
  isModalOpen,
  selectedInstruction,
  onClose,
}) {
  const closeHandler = () => {
    onClose();
    setPage(1);
  };

  const [page, setPage] = useState(1);
  // --------------------------------------------------------
  // Logo
  const { data: companyLogo } = useGetCompanyLogo(
    selectedInstruction?.companyId,
    isModalOpen && !!selectedInstruction?.companyId
  );

  const logoSrc =
    companyLogo?.success && companyLogo?.imageBase64
      ? `data:${companyLogo.contentType};base64,${companyLogo.imageBase64}`
      : '';
  // --------------------------------------------------------
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${
        isModalOpen
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0 print:pointer-events-auto! print:opacity-100!'
      }`}
    >
      <div className="fixed right-6 bottom-6 z-50 md:static print:hidden">
        <button
          onClick={() => {
            setPage(page - 1);
          }}
          disabled={page === 1}
          className={`flex size-10 cursor-pointer items-center justify-center rounded-[10px] bg-blue-300 px-2 py-1 transition-all delay-75 duration-100 hover:scale-110 ${page === 1 && 'cursor-not-allowed opacity-50'}`}
        >
          <GrLinkNext />
        </button>
      </div>
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] print:hidden!"
        onClick={closeHandler}
      />
      <div
        dir="rtl"
        className={`relative rounded-[15px] bg-white p-3 text-white shadow-2xl transition-all duration-300 print:scale-85 print:shadow-none ${
          isModalOpen
            ? 'translate-y-0 scale-40 opacity-100 md:scale-75'
            : '-translate-y-10 scale-0 opacity-0'
        }`}
      >
        <div className="flex h-[1123px] w-[794px] flex-col border bg-white text-black">
          {page === 1 && (
            <>
              {/* Details-title-logo */}
              <div className="grid grid-cols-4">
                <div className="flex items-center justify-center border-b border-l">
                  <img
                    src={logoSrc}
                    alt="logo"
                    className="h-18 w-28 object-contain"
                  />
                </div>
                <div className="col-span-2 flex items-center justify-center border-b border-l">
                  <h1 className="font-[Vazirmatn] font-bold">
                    دستورالعمل پارامترهای راه اندازی و تنظیم کنترل فرایند I.S
                  </h1>
                </div>
                <div className="flex flex-col justify-center border-b text-[15px]">
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">کد سند :</span>
                    <span className="font-[AvenirLTProHeavy]">W0505</span>
                  </p>
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">شماره ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">04</span>
                  </p>
                  <p className="space-x-1 pr-2">
                    <span className="font-[SamimBold]">تاریخ ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">1403/06/18</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-around border-b pr-1 text-lg">
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] font-semibold">نام محصول :</p>
                  <p className="pr-1 font-[AvenirLTProMedium]">
                    250CC Jam JAR -shrink TO66 (180*30)
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] font-semibold">کد محصول :</p>
                  <p className="font-[AvenirLTProMedium]">11;79924</p>
                </div>
              </div>
              <div className="flex items-center justify-around border-b pr-1">
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    سرعت ماشین :
                  </p>
                  <p className="font-[AvenirLTProMedium]">208</p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    شماره خط :
                  </p>
                  <p className="font-[AvenirLTProMedium]">2</p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    وزن محصول(g) :
                  </p>
                  <p className="font-[AvenirLTProMedium]">190+5</p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    راندمان :
                  </p>
                  <p className="font-[AvenirLTProMedium]">%80</p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    زمان صحه گذاری :
                  </p>
                  <p className="font-[AvenirLTProMedium]">07:30</p>
                </div>
                <div className="flex items-center space-x-1">
                  <p className="font-[Vazirmatn] text-sm font-semibold">
                    تاریخ :
                  </p>
                  <p className="font-[AvenirLTProMedium]">1402/10/09</p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                فیدر
              </p>
              <div className="grid grid-cols-4 text-center">
                <div>
                  <p className="border-b border-l font-bold">SPEED</p>
                  <p className="border-b border-l font-[AvenirLTProMedium]">
                    208
                  </p>
                </div>
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    قطر لگن (in)
                  </p>
                  <p className="border-b border-l font-[AvenirLTProMedium]">
                    10
                  </p>
                </div>
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    حرارت فورهارث (C)
                  </p>
                  <p className="grid grid-cols-3 border-b border-l font-[AvenirLTProMedium]">
                    <span className="border-l">1195</span>
                    <span className="border-l">1180</span>
                    <span>1168</span>
                  </p>
                </div>
                <div>
                  <p className="border-b font-[Vazirmatn] font-bold">
                    حرارت فیدر (C)
                  </p>
                  <p className="border-b font-[AvenirLTProMedium]">1168</p>
                </div>
              </div>
              <div className="grid grid-cols-3 text-center">
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    قطر و شماره اریفیس (mm)
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    41
                  </p>
                </div>
                <div>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[Vazirmatn] font-bold"
                  >
                    قطر و شماره پلانجر (mm)
                  </p>
                  <p className="border-b border-l font-[AvenirLTProMedium]">
                    16
                  </p>
                </div>
                <div>
                  <p className="border-b font-[Vazirmatn] font-bold">
                    شماره پشت لقمه (in)
                  </p>
                  <p dir="ltr" className="border-b font-[AvenirLTProMedium]">
                    2 1/2
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 text-center">
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    شماره اسپیسر
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    41
                  </p>
                </div>
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    &nbsp;
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    &nbsp;
                  </p>
                </div>
                <div>
                  <p className="border-b font-[Vazirmatn] font-bold">&nbsp;</p>
                  <p dir="ltr" className="border-b font-[AvenirLTProMedium]">
                    &nbsp;
                  </p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                تجهیزات دلیوری
              </p>
              <div className="grid grid-cols-4 text-center">
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    شماره تیغه
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    707
                  </p>
                </div>
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    شماره اسکوپ (in)
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    2 1/2
                  </p>
                </div>
                <div>
                  <p className="border-b border-l font-[Vazirmatn] font-bold">
                    شماره تراف (in)
                  </p>
                  <p
                    dir="ltr"
                    className="border-b border-l font-[AvenirLTProMedium]"
                  >
                    2 1/2
                  </p>
                </div>
                <div>
                  <p className="border-b font-[Vazirmatn] font-bold">
                    شماره دفلکتور (in)
                  </p>
                  <p dir="ltr" className="border-b font-[AvenirLTProMedium]">
                    2 1/2
                  </p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                پارامترهای مربوط به کنترل عملکرد سکشن های IS
              </p>
              <div className="grid grid-cols-2 border-b font-[Vazirmatn] text-sm font-bold">
                <div className="grid grid-cols-5 text-center">
                  <div className="border-l">DURATION</div>
                  <div className="border-l">END</div>
                  <div>BEGIN</div>
                  <div className="col-span-2 border-r">
                    پارامترهای قابل کنترل
                  </div>
                </div>
                <div className="grid grid-cols-5 text-center">
                  <div className="border-r">DURATION</div>
                  <div className="border-r">END</div>
                  <div className="border-r">BEGIN</div>
                  <div className="col-span-2 border-r">
                    پارامترهای قابل کنترل
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2">
                <div>
                  {selectedInstruction?.controlParams
                    ?.slice(18)
                    ?.map((item, index) => (
                      <div
                        key={index}
                        className="grid h-[38.8px] grid-cols-5 border-b text-center"
                      >
                        <div className="flex items-center justify-center border-l font-[AvenirLTProMedium]">
                          {item?.duration}
                        </div>
                        <div className="flex items-center justify-center border-l font-[AvenirLTProMedium]">
                          {item?.end}
                        </div>
                        <div className="flex items-center justify-center font-[AvenirLTProMedium]">
                          {item?.begin}
                        </div>
                        <div className="col-span-2 flex items-center justify-center border-r font-[Vazirmatn] font-bold">
                          {item?.paramName}
                        </div>
                      </div>
                    ))}
                </div>
                <div>
                  {selectedInstruction?.controlParams
                    ?.slice(0, 18)
                    ?.map((item, index) => (
                      <div
                        key={index}
                        className="grid h-[38.8px] grid-cols-5 border-r border-b text-center"
                      >
                        <div className="flex items-center justify-center border-l font-[AvenirLTProMedium]">
                          {item?.duration}
                        </div>
                        <div className="flex items-center justify-center border-l font-[AvenirLTProMedium]">
                          {item?.end}
                        </div>
                        <div className="flex items-center justify-center font-[AvenirLTProMedium]">
                          {item?.begin}
                        </div>
                        <div className="col-span-2 flex items-center justify-center border-r font-[Vazirmatn] font-bold">
                          {item?.paramName}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </>
          )}

          {page === 2 && (
            <>
              {/* Details-title-logo */}
              <div className="grid grid-cols-4">
                <div className="flex items-center justify-center border-b border-l">
                  <img
                    src={logoSrc}
                    alt="logo"
                    className="h-18 w-28 object-contain"
                  />
                </div>
                <div className="col-span-2 flex items-center justify-center border-b border-l">
                  <h1 className="font-[Vazirmatn] font-bold">
                    دستورالعمل پارامترهای راه اندازی و تنظیم کنترل فرایند I.S
                  </h1>
                </div>
                <div className="flex flex-col justify-center border-b text-[15px]">
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">کد سند :</span>
                    <span className="font-[AvenirLTProHeavy]">W0505</span>
                  </p>
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">شماره ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">04</span>
                  </p>
                  <p className="space-x-1 pr-2">
                    <span className="font-[SamimBold]">تاریخ ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">1403/06/18</span>
                  </p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                تعداد قالب و متعلقات درخواستی I.S
              </p>
              <div className="grid h-20 grid-cols-12 border-b font-[Vazirmatn] font-bold">
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">قالب</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">بافل</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">پلانچر</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">نک رینگ</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">
                    گاید رینگ
                  </span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="shrink-0 -rotate-90 text-center leading-5">
                    لوله خنک کن پلانچر
                  </span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">فانل</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">
                    انبر برنجی
                  </span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">
                    باتم پلیت
                  </span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">بلنگ</span>
                </p>
                <p className="flex flex-col items-center justify-center border-l">
                  <span className="-rotate-90 whitespace-nowrap">بلوهد</span>
                </p>
                <p className="flex flex-col items-center justify-center">
                  <span className="-rotate-90 whitespace-nowrap">تمپل</span>
                </p>
              </div>
              <div className="grid h-15 grid-cols-12 border-b text-center font-[AvenirLTProMedium]">
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center border-l">20</p>
                <p className="flex items-center justify-center">20</p>
              </div>
              <div className="mt-2 grid grid-cols-10 border-t border-b">
                <div className="flex items-center justify-center border-l text-center font-[Vazirmatn] font-bold">
                  پارامترهای تحت کنترل
                </div>
                <div className="col-span-9 flex flex-col">
                  <div className="grid grid-cols-9 border-b text-center font-[Vazirmatn] font-bold">
                    <p className="border-l">ارتفاع محصول (mm)</p>
                    <p className="border-l">فن کولینگ کاموایر</p>
                    <p className="border-l">فن کولینگ ماشین</p>
                    <p className="border-l">فشار هوای ماشین (bar)</p>
                    <p className="border-l">فشار هوای تیک اوت</p>
                    <p className="border-l">فشار هوای ولو بلوک (bar)</p>
                    <p className="border-l">فشار هوای بافل</p>
                    <p className="border-l">فشار هوای ستل بلو</p>
                    <p>فشار هوای فتینال بلو</p>
                  </div>
                  <div className="grid h-10 grid-cols-9 text-center font-[AvenirLTProMedium] *:flex *:items-center *:justify-center">
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p className="border-l">10</p>
                    <p>10</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 border-b px-2">
                <div className="flex items-center space-x-3">
                  <p className="font-[Vazirmatn] text-lg font-bold">
                    دمای قالب :
                  </p>
                  <p className="font-[AvenirLTProMedium]">50</p>
                </div>
                <div className="flex items-center space-x-5">
                  <p className="font-[Vazirmatn] text-lg font-bold">
                    خنک کاری :
                  </p>
                  <p className="font-[Vazirmatn] text-lg font-bold">
                    کولینگ قالب و بلنک
                  </p>

                  <p className="relative h-4 w-6 rounded-sm border">
                    <span className="relative inline-block h-4 w-6 rounded-sm border">
                      {selectedInstruction?.moldAndBlankCooling === true && (
                        <TiTick className="absolute -bottom-1 -left-0.5 text-3xl text-black" />
                      )}
                    </span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 border-b px-2 py-1 font-[Vazirmatn] font-bold">
                <p>گرمکاری :</p>
                <div className="flex items-center space-x-2">
                  <p>استفادع از مشعل برای کانوایر</p>
                  <p className="relative h-4 w-6 rounded-sm border">
                    {selectedInstruction?.useBurnerForConveyor === true && (
                      <TiTick className="absolute -bottom-1 -left-0.5 text-3xl text-black" />
                    )}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <p>استفاده از مشعل برای کراس کانوایر</p>
                  <p className="relative h-4 w-6 rounded-sm border">
                    {selectedInstruction?.useBurnerForCrossConveyor ===
                      true && (
                      <TiTick className="absolute -bottom-1 -left-0.5 text-3xl text-black" />
                    )}{' '}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 border-b px-2 py-1 font-[Vazirmatn] font-bold">
                <p>
                  <span>نوع روغن بلنک مصرفی :</span>
                  <span></span>
                </p>
                <p>
                  <span>نوع آب صابون مصرفی :</span>
                  <span></span>
                </p>
              </div>
              <div>
                <div className="grid grid-cols-9 border-b text-center font-[Vazirmatn] font-bold *:border-l">
                  <p className="col-span-3">سرعت کراس کانوایر</p>
                  <p className="col-span-3">سرعت ترانسفر</p>
                  <p className="">سرعت کانوایر ماشین</p>
                  <p>سرعت تیوپ</p>
                  <p className="border-none">سرعت زنجیر گرمخانه</p>
                </div>
                <div className="grid h-10 grid-cols-9">
                  <div className="col-span-3 grid grid-cols-4 text-center font-[AvenirLTProMedium] *:flex *:items-center *:justify-center *:border-b *:border-l">
                    <p>10</p>
                    <p>85</p>
                    <p>29</p>
                    <p>21</p>
                  </div>
                  <div className="col-span-3 grid grid-cols-5 text-center font-[AvenirLTProMedium] *:flex *:items-center *:justify-center *:border-b *:border-l">
                    <p>06</p>
                    <p>05</p>
                    <p>21</p>
                    <p>10</p>
                    <p>15</p>
                  </div>
                  <div className="grid grid-cols-2 text-center font-[AvenirLTProMedium] *:flex *:items-center *:justify-center *:border-b *:border-l">
                    <p>40</p>
                    <p>455</p>
                  </div>
                  <div className="flex items-center justify-center border-b border-l font-[AvenirLTProMedium]">
                    51
                  </div>
                  <div className="flex items-center justify-center border-b font-[AvenirLTProMedium]">
                    516
                  </div>
                </div>
                <div className="mt-8">
                  <p className="px-2 font-[Vazirmatn] text-xl font-bold">
                    شرح ضایعات کنترل کیفیت :
                  </p>
                  <p className="px-6 font-[Vazirmatn]">
                    ضایعات عمده این خط عبارت بود از جدول زیر که موارد انجام شد.
                  </p>
                  <div>
                    <div className="grid grid-cols-11 border-t border-b text-center font-[Vazirmatn] font-bold">
                      <p className="border-l">ردیف</p>
                      <p className="col-span-2 border-l">شرح ضایعات</p>
                      <p className="col-span-4 border-l">علت</p>
                      <p className="col-span-4">اقدام اصلاحی</p>
                    </div>
                    <div>
                      {selectedInstruction?.defects?.map((item, index) => (
                        <div
                          className="grid h-10 grid-cols-11 border-b text-center font-[Vazirmatn] *:flex *:items-center *:justify-center"
                          key={item.id}
                        >
                          <p className="border-l font-[AvenirLTProMedium]">
                            {index + 1}
                          </p>
                          <p className="col-span-2 border-l">
                            {item?.description}
                          </p>
                          <p className="col-span-4 border-l">{item?.reason}</p>
                          <p className="col-span-4">{item?.correctiveAction}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="mt-5 grid grid-cols-10 border-t border-b text-center font-[Vazirmatn] font-bold">
                      <p className="border-l">ردیف</p>
                      <p className="col-span-9">شرح تغییرات</p>
                    </div>
                    <div>
                      {selectedInstruction?.changes?.map((item, index) => (
                        <div className="grid h-15 grid-cols-10 border-b">
                          <p className="flex items-center justify-center border-l font-[AvenirLTProMedium]">
                            {index + 1}
                          </p>
                          <p className="col-span-9 px-1 text-sm">
                            {item?.description} لورم ایپسوم متن ساختگی با تولید
                            سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان
                            گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
                            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی ستون
                            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی و
                            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی
                            سطرآنچنان که لازم است، و برای شرایط فعلی
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {page === 3 && (
            <>
              {/* Details-title-logo */}
              <div className="grid grid-cols-4">
                <div className="flex items-center justify-center border-b border-l">
                  <img
                    src={logoSrc}
                    alt="logo"
                    className="h-18 w-28 object-contain"
                  />
                </div>
                <div className="col-span-2 flex items-center justify-center border-b border-l">
                  <h1 className="font-[Vazirmatn] font-bold">
                    دستورالعمل پارامترهای راه اندازی و تنظیم کنترل فرایند I.S
                  </h1>
                </div>
                <div className="flex flex-col justify-center border-b text-[15px]">
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">کد سند :</span>
                    <span className="font-[AvenirLTProHeavy]">W0505</span>
                  </p>
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">شماره ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">04</span>
                  </p>
                  <p className="space-x-1 pr-2">
                    <span className="font-[SamimBold]">تاریخ ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">1403/06/18</span>
                  </p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b py-1 font-[Vazirmatn] font-bold">
                FEEDER MACHINE
              </p>
              <div className="grid grid-cols-3 border-b font-[AvenirLTProMedium] font-bold">
                <div className="flex w-full flex-col">
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">&nbsp;</p>
                    <p className="col-span-2 py-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">&nbsp;</p>
                    <p className="col-span-2 py-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">&nbsp;</p>
                    <p className="col-span-2 py-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className=""></p>
                    <p className="col-span-2 py-1">REFERENCE</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className=""></p>
                    <p className="col-span-2 py-1">REFERENCE</p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className=""></p>
                    <p className="col-span-2 py-1">REFERENCE</p>
                  </div>
                </div>
                <div className="flex w-full flex-col border-r">
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      COOLING START
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      COOLING STOP
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      SHEAR START
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      SHEAR SPEED
                    </p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">200</p>
                    <p className="col-span-2 border-r py-1">SHEAR ACC</p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="">200</p>
                    <p className="col-span-2 border-r py-1">SHEAR DEC</p>
                  </div>
                </div>
                <div className="flex w-full flex-col border-r">
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      MACHINE SPEED
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      PUNCH HEIGHT
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      PUNCH TRIP
                    </p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      ADJUST UNIT
                    </p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">200</p>
                    <p className="col-span-2 border-r py-1">DROP NUMBER</p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="">&nbsp;</p>
                    <p className="col-span-2 border-r py-1">&nbsp;</p>
                  </div>
                </div>
              </div>
              <p className="flex items-center justify-center border-b py-1 font-[Vazirmatn] font-bold">
                MAC VALVE
              </p>
              <div className="grid grid-cols-3 border-b font-[AvenirLTProMedium] font-bold">
                <div className="flex flex-col">
                  <p className="flex h-10 items-center justify-center border-b">
                    Front Plunger Cooling Pressure
                  </p>
                  <p className="flex h-20 items-center justify-center border-b">
                    2.90
                  </p>
                  <p className="flex h-10 items-center justify-center border-b">
                    Back Plunger Cooling Pressure
                  </p>
                  <p className="flex h-20 items-center justify-center">2.40</p>
                </div>
                <div className="border-r">
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Final blow 1 pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Final blow 2 pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Front count blow 1 pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Front count blow 2 pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r px-1 text-sm">
                      Back count blow 1 pressure
                    </p>
                  </div>
                  <div className="grid h-11 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r px-1 text-sm">
                      Back count blow 2 pressure
                    </p>
                  </div>
                </div>
                <div className="border-r">
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Front Plunger - upper 1 Pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Front Plunger - upper 2 Pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Front Plunger - upper 3 Pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Back Plunger - upper 1 Pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Back Plunger - upper 2 Pressure
                    </p>
                  </div>
                  <div className="grid h-10 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p>0.55</p>
                    <p className="col-span-2 border-r text-sm">
                      Back Plunger - upper 3 Pressure
                    </p>
                  </div>
                </div>
              </div>
              <p className="flex items-center justify-center border-b py-1 font-[Vazirmatn] text-lg font-bold">
                Takeout
              </p>
              <div className="grid grid-cols-3 border-b font-[AvenirLTProMedium] font-bold">
                <div className="flex w-full flex-col">
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">ADD SPEED</p>
                  </div>
                  <div className="grid h-8 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">MINUS SPEED</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">ADD SPEED</p>
                  </div>
                  <div className="grid h-8.5 grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">MINUS SPEED</p>
                  </div>
                  <div className="grid grid-cols-3 border-b text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">ADD SPEED</p>
                  </div>
                  <div className="grid grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="">1000</p>
                    <p className="col-span-2 py-1">MINUS SPEED</p>
                  </div>
                </div>
                <div className="flex w-full flex-col border-r">
                  <div className="grid h-8 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      Takeout OUT position
                    </p>
                  </div>
                  <div className="grid h-8 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      Takeout UP position
                    </p>
                  </div>
                  <div className="grid h-8.5 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      Takeout OUT ANGEL
                    </p>
                  </div>
                  <div className="grid h-8.5 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-2 border-r border-b py-1">
                      Takeout IN ANGEL
                    </p>
                  </div>
                  <div className="grid h-17 grid-cols-3 text-center *:flex *:items-center *:justify-center">
                    <p className="">200</p>
                    <p className="col-span-2 border-r py-1">Takeout UP ANGEL</p>
                  </div>
                </div>
                <div className="flex w-full flex-col border-r">
                  <div className="grid h-8 grid-cols-4 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-3 border-r border-b py-1">
                      Takeout IN speed r/min
                    </p>
                  </div>
                  <div className="grid h-8 grid-cols-4 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-3 border-r border-b py-1">
                      Take out Out speed r/min
                    </p>
                  </div>
                  <div className="grid h-17 grid-cols-4 text-center *:flex *:items-center *:justify-center">
                    <p className="border-b">200</p>
                    <p className="col-span-3 border-r border-b py-1">
                      Take out UP speed r/min
                    </p>
                  </div>
                  <div className="grid h-17 grid-cols-4 text-center *:flex *:items-center *:justify-center">
                    <p className="">200</p>
                    <p className="col-span-3 border-r py-1 text-sm">
                      Take out MODE speed r/min
                    </p>
                  </div>
                </div>
              </div>
              <p className="flex items-center justify-center border-b py-1 font-[Vazirmatn] text-lg font-bold">
                Deviation
              </p>
              <div className="grid grid-cols-2">
                <div
                  dir="ltr"
                  className="border-b border-l font-[AvenirLTProMedium] font-bold"
                >
                  <div className="grid grid-cols-2 border-b px-1">
                    <p className="flex gap-2">
                      <span>Finger acc time : </span>
                      <span>5000</span>
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <span>Dec Time :</span>
                      <span>600</span>
                    </p>
                  </div>
                  <div className="flex space-x-5 border-b px-1">
                    <p>Plate running position :</p>
                    <p>90</p>
                  </div>
                  <div className="flex space-x-5 border-b px-1">
                    <p>Plate reverse speed coefficien :</p>
                    <p>1.3</p>
                  </div>
                  <div className="grid grid-cols-2 border-b px-1">
                    <p className="flex gap-2">
                      <span>Forward acc time :</span>
                      <span>5000</span>
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <span>Dec Time :</span>
                      <span>1500</span>
                    </p>
                  </div>
                  <div className="flex space-x-5 border-b px-1">
                    <p>Finger accelertion position :</p>
                    <p>90</p>
                  </div>
                  <div className="flex space-x-5 px-1">
                    <p>finger deceleration position :</p>
                    <p>286</p>
                  </div>
                </div>
                <div dir="ltr" className="font-[AvenirLTProMedium] font-bold">
                  <div className="flex items-center space-x-2 border-b px-1">
                    <p>Finger 1 extended phase :</p>
                    <p>580</p>
                  </div>
                  <div className="flex items-center space-x-2 border-b px-1">
                    <p>Plate waiting phase :</p>
                    <p></p>
                  </div>
                  <div className="flex items-center space-x-2 border-b px-1">
                    <p>finger waiting phase :</p>
                    <p></p>
                  </div>
                  <div className="flex items-center space-x-2 border-b px-1">
                    <p>Following speed coefficien :</p>
                    <p></p>
                  </div>
                  <div className="flex items-center space-x-2 border-b px-1">
                    <p>Finger extended position :</p>
                    <p></p>
                  </div>
                  <div className="flex items-center space-x-2 border-b px-1">
                    &nbsp;
                  </div>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                ASSIST-MOTION DATA
              </p>
              <div>
                <div className="grid grid-cols-7 border-b text-center font-[AvenirLTProMedium] text-xs font-bold">
                  <p className="border-l">SCOOP PAINT END(DEGREE)</p>
                  <p className="border-l">SCOOP PAINT BEGIN(DEGREE)</p>
                  <p className="border-l">SCOOP PAINT CYCLE(CUTS)</p>
                  <p className="border-l">STACKER PHASE ADJUST</p>
                  <p className="border-l">STACKRT QUANTITY (NUMBER)</p>
                  <p className="border-l">SPRAY END(DEGREE)</p>
                  <p>SPRAY BEGIN(DEGREE)</p>
                </div>
                <div className="grid grid-cols-7 border-b text-center font-[AvenirLTProMedium] font-bold">
                  <p className="border-l">080</p>
                  <p className="border-l">95</p>
                  <p className="border-l">21</p>
                  <p className="border-l">16</p>
                  <p className="border-l">07</p>
                  <p className="border-l">20</p>
                  <p>20</p>
                </div>
              </div>
            </>
          )}
          {page === 4 && (
            <>
              {/* Details-title-logo */}
              <div className="grid grid-cols-4">
                <div className="flex items-center justify-center border-b border-l">
                  <img
                    src={logoSrc}
                    alt="logo"
                    className="h-18 w-28 object-contain"
                  />
                </div>
                <div className="col-span-2 flex items-center justify-center border-b border-l">
                  <h1 className="font-[Vazirmatn] font-bold">
                    دستورالعمل پارامترهای راه اندازی و تنظیم کنترل فرایند I.S
                  </h1>
                </div>
                <div className="flex flex-col justify-center border-b text-[15px]">
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">کد سند :</span>
                    <span className="font-[AvenirLTProHeavy]">W0505</span>
                  </p>
                  <p className="space-x-1 border-b pr-2">
                    <span className="font-[SamimBold]">شماره ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">04</span>
                  </p>
                  <p className="space-x-1 pr-2">
                    <span className="font-[SamimBold]">تاریخ ویرایش :</span>
                    <span className="font-[AvenirLTProHeavy]">1403/06/18</span>
                  </p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                STACKER CONTROL SYSTEM
              </p>
              <div className="grid grid-cols-2">
                <div className="text-center font-[AvenirLTProMedium]">
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">LIFT SPEED</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">LIFT ACC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">LIFT DEC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FAILL SPEED</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FAIL ACC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FAILL DEC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">TIMING</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">NO.OF SINGNALS</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">RUN PHASE</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">WAITING TIME</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">FORWARD POS</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">LIFTING POS</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">DESCEND POS</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">CYCLE TIME</p>
                  </div>
                </div>
                <div className="border-r text-center font-[AvenirLTProMedium]">
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FWD SPEED</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FWD ACC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">FWD DEC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV SPEED</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV ACC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV DEC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV.1 POS</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV.1 SPEED</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV.1 ACC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>1000</p>
                    <p className="border-r pl-1">REV.1 DEC</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">&nbsp;</p>
                  </div>
                  <div className="grid grid-cols-2 border-b">
                    <p>&nbsp;</p>
                    <p className="border-r pl-1">&nbsp;</p>
                  </div>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                دمای زون های گرمخانه
              </p>
              <div>
                <div className="grid grid-cols-8 border-b text-center font-[AvenirLTProMedium] font-bold">
                  <p className="border-l">1</p>
                  <p className="border-l">2</p>
                  <p className="border-l">3</p>
                  <p className="border-l">4</p>
                  <p className="border-l">5</p>
                  <p className="border-l">6</p>
                  <p className="border-l">7</p>
                  <p>8</p>
                </div>
                <div className="grid grid-cols-8 border-b text-center font-[AvenirLTProMedium]">
                  <p className="border-l">100</p>
                  <p className="border-l">100</p>
                  <p className="border-l">100</p>
                  <p className="border-l">200</p>
                  <p className="border-l">100</p>
                  <p className="border-l">100</p>
                  <p className="border-l">100</p>
                  <p>100</p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                Deviation section phase
              </p>
              <div>
                <div className="grid grid-cols-8 border-b text-center font-[AvenirLTProMedium] font-bold">
                  <p className="border-l">1</p>
                  <p className="border-l">2</p>
                  <p className="border-l">3</p>
                  <p className="border-l">4</p>
                  <p className="border-l">5</p>
                  <p className="border-l">6</p>
                  <p className="border-l">7</p>
                  <p>8</p>
                </div>
                <div className="grid grid-cols-8 border-b text-center font-[AvenirLTProMedium]">
                  <p className="border-l">100</p>
                  <p className="border-l">200</p>
                  <p className="border-l">300</p>
                  <p className="border-l">400</p>
                  <p className="border-l">500</p>
                  <p className="border-l">600</p>
                  <p className="border-l">700</p>
                  <p>800</p>
                </div>
              </div>
              <div
                dir="ltr"
                className="grid grid-cols-2 font-[AvenirLTProMedium]"
              >
                <div className="flex items-center space-x-2 border-b">
                  <p className="pl-1 font-bold">Revolve Ratio Numberator :</p>
                  <p>10</p>
                </div>
                <div className="flex items-center space-x-2 border-b border-l">
                  <p className="pl-1 font-bold">Speed Setting :</p>
                  <p>20</p>
                </div>
                <div className="flex items-center space-x-2 border-b">
                  <p className="pl-1 font-bold">Revolve Ratio Denominator :</p>
                  <p>30</p>
                </div>
                <div className="flex items-center space-x-2 border-b">
                  <p className="border-l pl-1 font-bold">
                    Operation Frequency :
                  </p>
                  <p>40</p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                Distributer Parameter
              </p>
              <div dir="ltr" className="text-center font-[AvenirLTProMedium]">
                <div className="grid grid-cols-7 border-b text-sm font-bold *:flex *:items-center *:justify-center">
                  <p className="border-r">Distributer speed</p>
                  <p className="border-r">Add speed</p>
                  <p className="border-r">Minus speed</p>
                  <p className="border-r">Origin offset</p>
                  <p className="border-r">Stop(sections)</p>
                  <p className="border-r">Distributer phase adjustment</p>
                  <p>Total phase adjustment</p>
                </div>
                <div className="grid grid-cols-7 border-b text-center">
                  <p className="border-r">10</p>
                  <p className="border-r">20</p>
                  <p className="border-r">30</p>
                  <p className="border-r">40</p>
                  <p className="border-r">50</p>
                  <p className="border-r">60</p>
                  <p>70</p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                Machine operating parameters
              </p>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                Firing order
              </p>
              <div
                dir="ltr"
                className="grid h-12 grid-cols-10 border-b text-center font-[AvenirLTProMedium]"
              >
                <div className="border-r">
                  <p className="font-bold">Sec 1 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 2 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 3 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 4 :</p>
                  <p></p>
                </div>

                <div className="border-r">
                  <p className="font-bold">Sec 5 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 6 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 7 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 8 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 9 :</p>
                  <p></p>
                </div>
                <div>
                  <p className="font-bold">Sec 10 :</p>
                  <p></p>
                </div>
              </div>
              <p className="flex items-center justify-center border-b font-[Vazirmatn] font-bold">
                Phase adjustment
              </p>
              <div
                dir="ltr"
                className="grid h-12 grid-cols-10 border-b text-center font-[AvenirLTProMedium]"
              >
                <div className="border-r">
                  <p className="font-bold">Sec 1 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 2 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 3 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 4 :</p>
                  <p></p>
                </div>

                <div className="border-r">
                  <p className="font-bold">Sec 5 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 6 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 7 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 8 :</p>
                  <p></p>
                </div>
                <div className="border-r">
                  <p className="font-bold">Sec 9 :</p>
                  <p></p>
                </div>
                <div>
                  <p className="font-bold">Sec 10 :</p>
                  <p></p>
                </div>
              </div>
              <div
                dir="ltr"
                className="grid grid-cols-3 font-[AvenirLTProMedium]"
              >
                <div className="flex items-center space-x-2 border-r border-b pl-1">
                  <p className="font-bold">Current section :</p>
                  <p>10</p>
                </div>
                <div className="flex items-center space-x-2 border-r border-b pl-1">
                  <p className="font-bold">current gobs :</p>
                  <p>2</p>
                </div>
                <div className="flex items-center space-x-2 border-b pl-1">
                  <p className="font-bold">Current bottle space :</p>
                  <p>135.8</p>
                </div>
              </div>

              <div className="grid h-45 grid-cols-3 font-[Vazirmatn] font-bold">
                <div className="flex items-center justify-center">
                  <p>امضاء تهیه کننده :</p>
                  <p></p>
                </div>
                <div className="flex items-center justify-center">
                  <p>امضاء تایید کننده :</p>
                  <p></p>
                </div>
                <div className="flex items-center justify-center">
                  <p>امضاء مدیر کارخانه :</p>
                  <p></p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="fixed bottom-6 left-6 z-50 md:static print:hidden">
        <button
          onClick={() => {
            setPage(page + 1);
          }}
          disabled={page === 4}
          className={`flex size-10 cursor-pointer items-center justify-center rounded-[10px] bg-blue-300 px-2 py-1 transition-all delay-75 duration-100 hover:scale-110 ${page === 4 && 'cursor-not-allowed opacity-50'}`}
        >
          <GrLinkPrevious />
        </button>
      </div>
    </div>
  );
}

export default ShowFormIsProcessInstruction;
