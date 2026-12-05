import React from 'react';
import { useFormContext } from 'react-hook-form';
import { IoCloseSharp } from 'react-icons/io5';

import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import TimePickerInput from '../../../../../Time/TimePickerInput';

import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from '@headlessui/react';

function FormIsProcessInstructionJsx({
  closeHandler,
  selectedInstruction,
  submitHandler,
  product,
}) {
  const {
    watch,
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useFormContext();

  console.log(watch());

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="5xl:text-[35px] pr-1.5 font-[Vazirmatn] text-sm font-semibold">
            {selectedInstruction ? `ویرایش گزارش  ` : 'افزودن گزارش '}
          </h1>
        </div>
        <p
          onClick={closeHandler}
          className="5xl:size-12 5xl:text-[35px] flex size-7 cursor-pointer items-center justify-center rounded-lg text-[16px] text-white/50 transition-all delay-75 duration-100 hover:bg-white/10 hover:text-white"
        >
          <span>
            <IoCloseSharp />
          </span>
        </p>
      </div>

      <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col">
        <div className="mt-5 md:grid md:grid-cols-4 md:gap-5">
          <div className="relative flex flex-col">
            <label htmlFor="date">تاریخ</label>
            <DatePicker
              calendar={persian}
              locale={persian_fa}
              placeholder="تاریخ ثبت گزارش"
              format="YYYY/MM/DD"
              calendarPosition="bottom-center"
              inputClass={`input-date mt-1 ${errors?.date ? 'border-red-500' : ''}`}
              value={watch('date') ? new Date(watch('date')) : ''}
              onChange={(value) =>
                setValue(
                  'date',
                  value ? value.toDate().toISOString().split('T')[0] : '',
                  { shouldValidate: true, shouldDirty: true }
                )
              }
            />
            {errors?.date && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.date?.message}`}
              </p>
            )}
          </div>
          <div className="relative flex flex-col">
            <label>زمان صحه گذاری</label>
            <TimePickerInput
              name="validationTime"
              value={watch('validationTime')}
              onChange={(name, value) =>
                setValue(name, value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              inputClassName={errors?.validationTime ? 'border-red-500!' : ''}
            />

            {errors?.validationTime && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors.validationTime.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="productName">انتخاب محصول</label>
            <div className="rounded-xl border border-white/10 text-[16px] font-semibold text-[Vazirmatn]">
              <Combobox
                immediate
                value={product?.selected}
                onChange={(value) => {
                  if (!value) return;

                  const weightText =
                    value.weight != null
                      ? value.weightTolerance != null
                        ? `${value.weight} ± ${value.weightTolerance}`
                        : String(value.weight)
                      : '';

                  setValue('productName', value.id ?? '', {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                  setValue('productCode', String(value.productCode ?? ''), {
                    shouldDirty: true,
                  });
                  setValue('productWeight', weightText, {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }}
                onClose={() => product?.setSearch('')}
              >
                <div className="relative">
                  <ComboboxInput
                    displayValue={(c) => (c?.id ? c.name : '')}
                    onChange={(e) => product?.setSearch(e.target.value)}
                    placeholder="انتخاب  محصول..."
                    autoComplete="off"
                    className="w-full rounded-xl bg-white/5 p-3 font-[Vazirmatn] text-white outline-none placeholder:text-white/50"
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
                  {product?.filtered?.length === 0 ? (
                    <div className="p-3 text-white/70">موردی پیدا نشد</div>
                  ) : (
                    product?.filtered?.map((c) => (
                      <ComboboxOption
                        key={c.id ?? 'empty'}
                        value={c}
                        className="cursor-pointer rounded-lg p-3 font-[Vazirmatn] text-white data-focus:bg-white/10 data-selected:bg-white/15"
                      >
                        {c.name}
                      </ComboboxOption>
                    ))
                  )}
                </ComboboxOptions>
              </Combobox>
            </div>
          </div>
          <div>
            <label htmlFor="productCode" className="4xl:text-[30px]">
              کدمحصول
              <input
                id="productCode"
                type="text"
                value={watch('productCode') || ''}
                readOnly
                className="input-number mt-1 font-[AvenirLTProHeavy]"
              />
            </label>
          </div>
          <div className="relative">
            <label htmlFor="productWeight">وزن محصول</label>
            <input
              id="productWeight"
              type="text"
              dir="ltr"
              value={watch('productWeight') || ''}
              readOnly
              placeholder="با انتخاب محصول پر می‌شود"
              className={`input-text mt-1 text-right font-[AvenirLTProHeavy] ${errors?.productWeight ? 'border-red-500' : ''}`}
            />
            {errors?.productWeight && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.productWeight?.message}`}
              </p>
            )}
          </div>

          <div className="relative">
            <label htmlFor="lineNumber">شماره خط</label>
            <input
              type="number"
              id="lineNumber"
              autoComplete="off"
              placeholder="شماره خط را وارد کنید"
              {...register('lineNumber')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.lineNumber ? 'border-red-500' : ''}`}
            />
            {errors?.lineNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.lineNumber?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="machineSpeed">سرعت ماشین</label>
            <input
              type="number"
              id="machineSpeed"
              autoComplete="off"
              placeholder="سرعت ماشین  را وارد کنید"
              {...register('machineSpeed')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.machineSpeed ? 'border-red-500' : ''}`}
            />
            {errors?.machineSpeed && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.machineSpeed?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="bladeNumber">راندمان</label>
            <input
              type="number"
              id="efficiency"
              autoComplete="off"
              placeholder="راندمان خط را وارد کنید"
              {...register('efficiency')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.efficiency ? 'border-red-500' : ''}`}
            />
            {errors?.efficiency && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.efficiency?.message}`}
              </p>
            )}
          </div>
        </div>
        <p className="my-3 border-t border-b border-white/30 text-center text-lg font-bold">
          فیدر
        </p>
        <div className="md:grid md:grid-cols-3 md:gap-5">
          <div className="relative">
            <label htmlFor="speed">SPEED</label>
            <input
              type="number"
              id="speed"
              autoComplete="off"
              placeholder="SPEED را وارد کنید"
              {...register('speed')}
              className={`input-text mt-1 font-[Vazirmatn] caret-orange-500 ${errors?.speed ? 'border-red-500' : ''}`}
            />
            {errors?.speed && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.speed?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="bowlDiameter">قطر لگن (in)</label>
            <input
              type="number"
              id="bowlDiameter"
              autoComplete="off"
              placeholder="قطر لگن را وارد کنید"
              {...register('bowlDiameter')}
              className={`input-text mt-1 font-[Vazirmatn] caret-orange-500 ${errors?.bowlDiameter ? 'border-red-500' : ''}`}
            />
            {errors?.bowlDiameter && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.bowlDiameter?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="bowlDiameter"> حرارت فیدر (C)</label>
            <input
              type="number"
              id="bowlDiameter"
              autoComplete="off"
              placeholder="قطر لگن را وارد کنید"
              {...register('bowlDiameter')}
              className={`input-text mt-1 font-[Vazirmatn] caret-orange-500 ${errors?.bowlDiameter ? 'border-red-500' : ''}`}
            />
            {errors?.bowlDiameter && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.bowlDiameter?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="forehearthZone1" className="font-[Vazirmatn]">
              حرارت فورهارث (Z1)
            </label>
            <input
              type="number"
              id="forehearthZone1"
              autoComplete="off"
              placeholder=" حرارت فورهارث را وارد کنید"
              {...register('forehearthZone1')}
              className={`input-text mt-1 caret-orange-500 ${errors?.forehearthZone1 ? 'border-red-500' : ''}`}
            />
            {errors?.forehearthZone1 && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.forehearthZone1?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="forehearthZone2" className="font-[Vazirmatn]">
              حرارت فورهارث (Z2)
            </label>
            <input
              type="number"
              id="forehearthZone2"
              autoComplete="off"
              placeholder=" حرارت فورهارث را وارد کنید"
              {...register('forehearthZone2')}
              className={`input-text mt-1 caret-orange-500 ${errors?.forehearthZone2 ? 'border-red-500' : ''}`}
            />
            {errors?.forehearthZone2 && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.forehearthZone2?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="forehearthZone3" className="font-[Vazirmatn]">
              حرارت فورهارث (Z3)
            </label>
            <input
              type="number"
              id="forehearthZone3"
              autoComplete="off"
              placeholder=" حرارت فورهارث را وارد کنید"
              {...register('forehearthZone3')}
              className={`input-text mt-1 caret-orange-500 ${errors?.forehearthZone3 ? 'border-red-500' : ''}`}
            />
            {errors?.forehearthZone3 && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.forehearthZone3?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="orificeDiameter" className="font-[Vazirmatn]">
              قطر و شماره اریفیس (mm)
            </label>
            <input
              type="number"
              id="orificeDiameter"
              autoComplete="off"
              placeholder="  قطر و شماره اریفیس را وارد کنید"
              {...register('orificeDiameter')}
              className={`input-text mt-1 caret-orange-500 ${errors?.orificeDiameter ? 'border-red-500' : ''}`}
            />
            {errors?.orificeDiameter && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.orificeDiameter?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="plungerGrooveDiameter" className="font-[Vazirmatn]">
              قطر و شماره پلانجر (in)
            </label>
            <input
              type="number"
              id="plungerGrooveDiameter"
              autoComplete="off"
              placeholder=" قطر و شماره پلانجر را وارد کنید"
              {...register('plungerGrooveDiameter')}
              className={`input-text mt-1 caret-orange-500 ${errors?.plungerGrooveDiameter ? 'border-red-500' : ''}`}
            />
            {errors?.plungerGrooveDiameter && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.plungerGrooveDiameter?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="backLaghmehNumber" className="font-[Vazirmatn]">
              شماره پشت لقمه (in)
            </label>
            <input
              type="number"
              id="backLaghmehNumber"
              autoComplete="off"
              placeholder=" شماره پشت لقمه را وارد کنید"
              {...register('backLaghmehNumber')}
              className={`input-text mt-1 caret-orange-500 ${errors?.backLaghmehNumber ? 'border-red-500' : ''}`}
            />
            {errors?.backLaghmehNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.backLaghmehNumber?.message}`}
              </p>
            )}
          </div>
        </div>
        <p className="my-3 border-t border-b border-white/30 text-center text-lg font-bold">
          تجهیزات دلیوری
        </p>
        <div className="md:grid md:grid-cols-4 md:gap-5">
          <div className="relative">
            <label htmlFor="bladeNumber">شماره تیغه</label>
            <input
              type="number"
              id="bladeNumber"
              autoComplete="off"
              placeholder=" شماره تیغه را وارد کنید"
              {...register('bladeNumber')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.bladeNumber ? 'border-red-500' : ''}`}
            />
            {errors?.bladeNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.bladeNumber?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="scoopNumber">شماره اسکوپ (in)</label>
            <input
              type="number"
              id="scoopNumber"
              autoComplete="off"
              placeholder=" شماره اسکوپ را وارد کنید"
              {...register('scoopNumber')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.scoopNumber ? 'border-red-500' : ''}`}
            />
            {errors?.scoopNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.scoopNumber?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="troughNumber">شماره تراف (in)</label>
            <input
              type="number"
              id="troughNumber"
              autoComplete="off"
              placeholder=" شماره تراف را وارد کنید"
              {...register('troughNumber')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.troughNumber ? 'border-red-500' : ''}`}
            />
            {errors?.troughNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.troughNumber?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="deflectorNumber">شماره دفلکتور (in)</label>
            <input
              type="number"
              id="deflectorNumber"
              autoComplete="off"
              placeholder=" شماره دفلکتور را وارد کنید"
              {...register('deflectorNumber')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.deflectorNumber ? 'border-red-500' : ''}`}
            />
            {errors?.deflectorNumber && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.deflectorNumber?.message}`}
              </p>
            )}
          </div>
        </div>
        <p className="my-3 border-t border-b border-white/30 text-center text-lg font-bold">
          پارامترهای مربوط به کنترل عملکرد سکشن های IS
        </p>
        <div></div>
      </form>
    </div>
  );
}

export default FormIsProcessInstructionJsx;
