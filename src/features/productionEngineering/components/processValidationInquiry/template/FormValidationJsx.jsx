import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { IoCloseSharp } from 'react-icons/io5';

import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import TimePickerInput from '../../../../../Time/TimePickerInput';

function FormValidationJsx({
  closeHandler,
  selectedValidation,
  submitHandler,
}) {
  const {
    watch,
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useFormContext();

  
  const isValidationTimeApproved = watch('isValidationTimeApproved');

  const { fields } = useFieldArray({ control, name: 'testResults' });
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="5xl:text-[35px] pr-1.5 font-[Vazirmatn] text-sm font-semibold">
            {selectedValidation ? `ویرایش گزارش  ` : 'افزودن گزارش '}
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
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="flex flex-col gap-5 md:grid md:grid-cols-3"
      >
        <div className="relative col-span-3 mt-5 flex flex-col md:w-fit">
          <label htmlFor="formDate">تاریخ</label>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            placeholder="تاریخ ثبت گزارش"
            format="YYYY/MM/DD"
            calendarPosition="bottom-center"
            inputClass={`input-date mt-2 ${errors?.formDate ? 'border-red-500' : ''}`}
            value={watch('formDate') ? new Date(watch('formDate')) : ''}
            onChange={(value) =>
              setValue(
                'formDate',
                value ? value.toDate().toISOString().split('T')[0] : '',
                { shouldValidate: true, shouldDirty: true }
              )
            }
          />
          {errors?.formDate && (
            <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
              {`* ${errors?.formDate?.message}`}
            </p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="productionLine">شماره خط</label>
          <input
            type="number"
            id="productionLine"
            autoComplete="off"
            placeholder="شماره خط مورد نظر را وارد کنید"
            {...register('productionLine')}
            className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.productionLine ? 'border-red-500' : ''}`}
          />
          {errors?.productionLine && (
            <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
              {`* ${errors?.productionLine?.message}`}
            </p>
          )}
        </div>

        <div className="relative">
          <label htmlFor="productName">نام محصول</label>
          <input
            type="text"
            id="productName"
            autoComplete="off"
            placeholder="نام محصول را انتخاب کنید"
            {...register('productName')}
            className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.productName ? 'border-red-500' : ''}`}
          />
          {errors?.productName && (
            <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
              {`* ${errors?.productName?.message}`}
            </p>
          )}
        </div>
        <div className="relative flex flex-col">
          <label htmlFor="changeoverDate">تاریخ صحه گذاری</label>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            placeholder="ثبت تاریخ صحه گذاری"
            format="YYYY/MM/DD"
            calendarPosition="bottom-center"
            inputClass={`input-date mt-2 ${errors?.changeoverDate ? 'border-red-500' : ''}`}
            value={
              watch('changeoverDate') ? new Date(watch('changeoverDate')) : ''
            }
            onChange={(value) =>
              setValue(
                'changeoverDate',
                value ? value.toDate().toISOString().split('T')[0] : '',
                { shouldValidate: true, shouldDirty: true }
              )
            }
          />
          {errors?.changeoverDate && (
            <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
              {`* ${errors?.changeoverDate?.message}`}
            </p>
          )}
        </div>
        <div className="col-span-3 rounded-xl border border-white/5 bg-white/5 p-4">
          <h1 className="font-[Vazirmatn] text-xl font-extrabold">
            نتایج آزمون ها
          </h1>
          {fields.map((item, index) => {
            const result = watch(`testResults.${index}.result`);

            return (
              <div
                key={item.id}
                className="mt-3 flex flex-col space-y-2 rounded-xl p-2 md:grid md:grid-cols-4"
              >
                <div>
                  <p className="font-[Samim]">{item.parameter}</p>
                  <input
                    type="hidden"
                    {...register(`testResults.${index}.parameter`)}
                  />
                </div>
                <div className="rounded- flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-3 py-2 md:w-50">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={!!result}
                    onClick={() =>
                      setValue(`testResults.${index}.result`, !result, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                    className={`relative h-6 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                      result ? 'bg-green-700/95' : 'bg-red-700'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${
                        result ? 'right-0.5' : 'right-6.5'
                      }`}
                    />
                  </button>
                  <p className="relative h-6 w-15 font-[Samim] text-sm">
                    <span
                      className={`absolute inset-0 flex justify-between transition-all duration-300 ease-in-out ${
                        result
                          ? 'translate-y-0 opacity-100'
                          : '-translate-y-1 opacity-0'
                      }`}
                    >
                      تایید
                    </span>
                    <span
                      className={`absolute inset-0 flex items-center justify-between transition-all duration-300 ease-in-out ${
                        result
                          ? 'translate-y-1 opacity-0'
                          : 'translate-y-0 opacity-100'
                      }`}
                    >
                      عدم تایید
                    </span>
                  </p>
                </div>
                <div className="col-span-2">
                  <input
                    type="text"
                    placeholder="توضیحات"
                    autoComplete="off"
                    {...register(`testResults.${index}.description`)}
                    className="input-text"
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="col-span-3 gap-5 space-y-2 rounded-xl border border-white/5 bg-white/5 p-4 md:grid md:grid-cols-3">
          <div className="relative flex flex-col">
            <label>ساعت شروع صحه گذاری</label>
            <TimePickerInput
              name="validationStartTime"
              value={watch('validationStartTime')}
              onChange={(name, value) =>
                setValue(name, value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              inputClassName={
                errors?.validationStartTime ? 'border-red-500!' : ''
              }
            />

            {errors?.validationStartTime && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors.validationStartTime.message}`}
              </p>
            )}
          </div>
          <div className="relative flex flex-col">
            <label>ساعت پایان صحه گذاری</label>
            <TimePickerInput
              name="validationEndTime"
              value={watch('validationEndTime')}
              onChange={(name, value) =>
                setValue(name, value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              inputClassName={
                errors?.validationEndTime ? 'border-red-500!' : ''
              }
            />
            {errors?.validationEndTime && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors.validationEndTime.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="deviationDuration">مدت زمان انحراف</label>
            <input
              type="text"
              id="deviationDuration"
              autoComplete="off"
              placeholder="مدت زمان انحراف را وارد کنید"
              {...register('deviationDuration')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.deviationDuration ? 'border-red-500' : ''}`}
            />
            {errors?.deviationDuration && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.deviationDuration?.message}`}
              </p>
            )}
          </div>

          <div className="relative flex flex-col">
            <label htmlFor="validationDate">تاریخ صحه گذاری</label>
            <DatePicker
              calendar={persian}
              locale={persian_fa}
              placeholder="تاریخ صحه گذاری"
              format="YYYY/MM/DD"
              calendarPosition="bottom-center"
              inputClass={`input-date mt-2 ${errors?.validationDate ? 'border-red-500' : ''}`}
              value={
                watch('validationDate') ? new Date(watch('validationDate')) : ''
              }
              onChange={(value) =>
                setValue(
                  'validationDate',
                  value ? value.toDate().toISOString().split('T')[0] : '',
                  { shouldValidate: true, shouldDirty: true }
                )
              }
            />
            {errors?.validationDate && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.validationDate?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="warmupDuration">طول گرمخانه</label>
            <input
              type="text"
              id="warmupDuration"
              autoComplete="off"
              placeholder="طول گرمخانه"
              {...register('warmupDuration')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.warmupDuration ? 'border-red-500' : ''}`}
            />
            {errors?.warmupDuration && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.warmupDuration?.message}`}
              </p>
            )}
          </div>
          <div className="relative">
            <label htmlFor="annealingChainSpeed">سرعت زنجیر گرمخانه</label>
            <input
              type="text"
              id="annealingChainSpeed"
              autoComplete="off"
              placeholder="سرعت زنجیر گرمخانه"
              {...register('annealingChainSpeed')}
              className={`input-text mt-1 font-[AvenirLTProHeavy] caret-orange-500 ${errors?.annealingChainSpeed ? 'border-red-500' : ''}`}
            />
            {errors?.annealingChainSpeed && (
              <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                {`* ${errors?.annealingChainSpeed?.message}`}
              </p>
            )}
          </div>
          <div className="relative flex flex-col">
            <label>وضعیت محصول</label>
            <div className="mt-1 flex flex-1 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <p className="font-[Vazirmatn] text-xs font-semibold">
                {`محصول در زمان صحه گذاری مورد تایید ${isValidationTimeApproved ? 'می باشد' : 'نمی باشد'}`}
              </p>

              <button
                type="button"
                role="switch"
                aria-checked={!!isValidationTimeApproved}
                onClick={() =>
                  setValue(
                    'isValidationTimeApproved',
                    !isValidationTimeApproved,
                    {
                      shouldDirty: true,
                      shouldValidate: true,
                    }
                  )
                }
                className={`relative h-6 w-12 shrink-0 cursor-pointer rounded-full transition-colors ${
                  isValidationTimeApproved ? 'bg-green-700/95' : 'bg-red-700'
                }`}
              >
                <span
                  className={`absolute top-0.5 size-5 rounded-full bg-white transition-all ${
                    isValidationTimeApproved ? 'right-0.5' : 'right-6.5'
                  }`}
                />
              </button>
            </div>

            {errors?.isValidationTimeApproved && (
              <p className="text-sm text-red-400">
                {errors.isValidationTimeApproved.message}
              </p>
            )}
          </div>
        </div>
        <div
          className={`col-span-3 grid transition-all duration-500 ease-in-out ${
            !isValidationTimeApproved
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
          aria-hidden={isValidationTimeApproved}
        >
          <div className="overflow-hidden">
            <div className="rounded-xl border border-white/5 bg-white/5 p-4">
              <p className="font-[Vazirmatn] text-xs font-bold md:text-lg">
                در صورت انحراف از زمان صحه گذاری این قسمت تکمیل گردد:
              </p>

              {['delayReason1', 'delayReason2', 'delayReason3'].map(
                (name, i) => (
                  <div key={name} className="relative mt-2">
                    <input
                      type="text"
                      id={name}
                      autoComplete="off"
                      tabIndex={isValidationTimeApproved ? -1 : 0}
                      placeholder={`علت طولانی شدن زمان صحه گذاری ${i + 1}`}
                      {...register(name)}
                      className={`input-text mt-1 caret-orange-500 ${
                        errors?.[name] ? 'border-red-500' : ''
                      }`}
                    />
                    {errors?.[name] && (
                      <p className="absolute top-18 right-5 rounded-xl bg-[#1c1c1c] px-1 text-xs text-red-500">
                        {`* ${errors[name].message}`}
                      </p>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
        <div className="sticky -bottom-4 z-10 col-span-3 -mx-6 mt-6 flex items-center justify-end gap-3 border-t border-white/10 bg-[#0c0c0c] px-6 py-4">
          <button
            type="button"
            onClick={closeHandler}
            className="cursor-pointer rounded-xl bg-white/10 px-5 py-3 font-[Vazirmatn] text-sm transition hover:bg-white/20"
          >
            انصراف
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer rounded-xl bg-orange-700/95 px-5 py-3 font-[Vazirmatn] text-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? 'در حال ارسال...'
              : selectedValidation
                ? 'ویرایش گزارش'
                : 'ثبت گزارش'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormValidationJsx;
