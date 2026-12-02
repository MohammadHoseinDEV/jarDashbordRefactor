import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import z from 'zod';
import FormValidationJsx from '../template/FormValidationJsx';
import {
  useCreateProcessvalidation,
  useUpdateProcessValidation,
} from '../../../Api/processValidation';
import { useGetFullAccess } from '../../../../../hooks/auth/authApi';
import { normalizeTime } from '../../../../../Time/date';

const validSchema = z
  .object({
    companyId: z.string(),
    formDate: z.string().min(1, 'وارد کردن تاریخ الزامی است'),
    productionLine: z.coerce.number().min(1, 'وارد کردن شماره خط الزامی است'),
    productName: z.string().optional(),
    changeoverDate: z.string().min(1, 'وارد کردن تاریخ الزامی است'),
    validationStartTime: z.string().min(1, 'وارد کردن ساعت شروع الزامی است'),
    validationEndTime: z.string().min(1, 'وارد کردن ساعت پایان الزامی است'),
    validationDate: z.string().min(1, 'وارد کردن تاریخ صحه گذاری الزامی است'),
    warmupDuration: z.coerce
      .number()
      .min(1, 'وارد کردن زمان طول گرمخانه الزامی است'),
    deviationDuration: z.coerce
      .number()
      .min(1, 'وارد کردن مدت زمان انحراف الزامی است'),
    annealingChainSpeed: z.coerce
      .number()
      .min(1, 'وارد کردن سرعت زنجیر گرمخانه الزامی است'),
    isValidationTimeApproved: z.boolean(),
    delayReason1: z.string().optional(),
    delayReason2: z.string().optional(),
    delayReason3: z.string().optional(),
    testResults: z.array(
      z.object({
        id: z.string().optional(),
        parameter: z.string().min(1, 'پارامتر الزامی است'),
        result: z.boolean(),
        description: z.string().optional(),
      })
    ),
  })
  .refine((d) => d.validationEndTime > d.validationStartTime, {
    message: 'ساعت پایان باید بعد از ساعت شروع باشد',
    path: ['validationEndTime'],
  });

const resultName = [
  {
    id: '1',
    name: 'کیفیت محصول',
  },
  {
    id: '2',
    name: 'شوک',
  },
  {
    id: '3',
    name: 'چیدمان محصول',
  },
  {
    id: '4',
    name: 'برچسب محصول',
  },
];

const initialState = {
  companyId: '',
  formNumber: '',
  formDate: '',
  productionLine: '',
  productName: '',
  changeoverDate: '',
  validationStartTime: '',
  validationEndTime: '',
  validationDate: '',
  warmupDuration: '',
  deviationDuration: '',
  isValidationTimeApproved: true,
  delayReason1: '',
  delayReason2: '',
  delayReason3: '',
  testResults: resultName?.map((r) => ({
    parameter: r?.name,
    result: true,
    description: '',
  })),
};

function FormValidation({ isModalOpen, selectedValidation, onClose }) {
  const methods = useForm({
    resolver: zodResolver(validSchema),
    defaultValues: initialState,
    mode: 'onSubmit',
  });
  const { reset, watch } = methods;

  useEffect(() => {
    if (!isModalOpen) return;

    if (selectedValidation) {
      reset({
        companyId: selectedValidation?.companyId ?? '',
        formDate: selectedValidation?.formDate ?? '',
        productionLine: selectedValidation?.productionLine ?? 0,
        productName: selectedValidation?.productName ?? '',
        changeoverDate: selectedValidation?.changeoverDate ?? '',
        validationStartTime: normalizeTime(
          selectedValidation?.validationStartTime ?? ''
        ),
        validationEndTime: normalizeTime(
          selectedValidation?.validationEndTime ?? ''
        ),
        validationDate: selectedValidation?.validationDate ?? '',
        warmupDuration: selectedValidation?.warmupDuration ?? '',
        deviationDuration: selectedValidation?.deviationDuration ?? '',
        annealingChainSpeed: selectedValidation?.annealingChainSpeed ?? '',
        isValidationTimeApproved: selectedValidation?.isValidationTimeApproved,
        delayReason1: selectedValidation?.delayReason1 ?? '',
        delayReason2: selectedValidation?.delayReason2 ?? '',
        delayReason3: selectedValidation?.delayReason3 ?? '',
        testResults: selectedValidation?.testResults?.length
          ? selectedValidation?.testResults?.map((s) => ({
              id: s?.id,
              parameter: s?.parameter ?? '',
              result: s?.result ?? null,
              description: s?.description ?? '',
            }))
          : {
              id: '',
              parameter: resultName?.name ?? '',
              result: null,
              description: '',
            },
      });
    } else {
      reset(initialState);
    }
  }, [selectedValidation, isModalOpen, reset]);

  const closeHandler = () => {
    onClose();
    reset(initialState);
  };

  const { data: pro, isLoading: profileLoading } = useGetFullAccess();
  const findCompany = pro?.companies?.find((c) => c.id);

  const createValidation = useCreateProcessvalidation();
  const updateValidation = useUpdateProcessValidation();

  const submitHandler = (data) => {
    const payload = {
      ...data,
      companyId: findCompany?.id,
      validationStartTime: data.validationStartTime + ':00',
      validationEndTime: data.validationEndTime + ':00',
    };

    if (!selectedValidation)
      return createValidation.mutate(payload, {
        onSuccess: () => {
          closeHandler();
        },
      });
    else {
      return updateValidation.mutate(
        { id: selectedValidation?.id, data: payload },
        {
          onSuccess: () => {
            closeHandler();
          },
        }
      );
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex h-screen items-center justify-center overflow-auto p-4 transition-opacity duration-300 ${
        isModalOpen
          ? 'pointer-events-auto opacity-100 '
          : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={closeHandler}
      />
      <div
        className={`no-scrollbar relative flex max-h-[90vh] transform flex-col overflow-auto rounded-[15px] bg-linear-to-b from-[#1c1c1c] to-[#0c0c0c] px-6 py-4 text-white shadow-2xl transition-all duration-300 ${
          isModalOpen
            ? ' translate-y-0 scale-100 opacity-100'
            : '-translate-y-10 scale-0 opacity-0'
        }`}
      >
        <FormProvider {...methods}>
          <FormValidationJsx
            closeHandler={closeHandler}
            selectedValidation={selectedValidation}
            submitHandler={submitHandler}
          />
        </FormProvider>
      </div>
    </div>
  );
}

export default FormValidation;
