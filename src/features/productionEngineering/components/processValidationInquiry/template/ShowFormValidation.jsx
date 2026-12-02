import React, { useState } from 'react';
import { useGetCompanyLogo } from '../../../../../hooks/company/companiApi';

import Logo from '../../../../../assets/images/logo.png';
import { normalizeTime, toShamsi } from '../../../../../Time/date';
import { useSignatureAccess } from '../../../../../hooks/userSignatureAccess';
import { MENU_URL } from '../../../../../permission/menuKeys';
import { useGetImageSign } from '../../../../../hooks/user/userApi';
import {
  useCreateSignFactoryManager,
  useCreateSignFinalProductionSupervisor,
  useCreateSignQcSuperVisor,
  useCreateSignRequester,
} from '../../../Api/processValidation';
import { useSelector } from 'react-redux';
import { IoCloseSharp } from 'react-icons/io5';
import { LuPencil } from 'react-icons/lu';

function ShowFormValidation({ isModalOpen, selectedValidation, onClose }) {
  const { userInfo } = useSelector((state) => state.auth);
  const [openCode, setOpenCode] = useState(false);
  const [password, setPassword] = useState('');
  const [signatureType, setSignatureType] = useState(null);
  const closeHandler = () => {
    onClose();
  };

  const handleOpenSignatureModal = (type) => {
    setSignatureType(type);
    setOpenCode(true);
  };

  // --------------------------------------------------------
  // Logo
  const { data: companyLogo } = useGetCompanyLogo(
    selectedValidation?.companyId,
    isModalOpen && !!selectedValidation?.companyId
  );

  const logoSrc =
    companyLogo?.success && companyLogo?.imageBase64
      ? `data:${companyLogo.contentType};base64,${companyLogo.imageBase64}`
      : Logo;
  // --------------------------------------------------------

  const { canSign } = useSignatureAccess(MENU_URL.PROCESS_VALIDATION_INQUERY);

  const canSignRequester = canSign('requester');
  const canSignQcSupervisor = canSign('qc-supervisor');
  const canSignFinalProductionSupervisor = canSign(
    'final-production-supervisor'
  );
  const canSignManager = canSign('factory-manager');

  const { data: signRequester } = useGetImageSign(
    selectedValidation?.requesterSignedByUserId
  );
  const { data: signQcSupervisor } = useGetImageSign(
    selectedValidation?.qcSupervisorSignedByUserId
  );
  const { data: signFinalProductionSupervisor } = useGetImageSign(
    selectedValidation?.finalProductionSupervisorSignedByUserId
  );
  const { data: signManager } = useGetImageSign(
    selectedValidation?.factoryManagerSignedByUserId
  );

  const requesterSignature = signRequester?.data?.signatureImageBase64;
  const qcSupervisorSignature = signQcSupervisor?.data?.signatureImageBase64;
  const finalProductionSupervisorSignature =
    signFinalProductionSupervisor?.data?.signatureImageBase64;
  const managerSignature = signManager?.data?.signatureImageBase64;

  const createSignRequester = useCreateSignRequester();
  const createSignQcSupervisor = useCreateSignQcSuperVisor();
  const createSignFinalProductionSupervisor =
    useCreateSignFinalProductionSupervisor();
  const createSignFactoryManager = useCreateSignFactoryManager();

  const handleSubmitSign = () => {
    if (signatureType === 'requester') {
      createSignRequester.mutate(
        {
          id: selectedValidation?.id,
          signaturePassword: password,
        },
        {
          onSuccess: () => {
            setOpenCode(false);
            onClose();
          },
        }
      );
    }
    if (signatureType === 'qc-supervisor') {
      createSignQcSupervisor.mutate(
        {
          id: selectedValidation?.id,
          signaturePassword: password,
        },
        {
          onSuccess: () => {
            setOpenCode(false);
            onClose();
          },
        }
      );
    }
    if (signatureType === 'final-production-supervisor') {
      createSignFinalProductionSupervisor.mutate(
        {
          id: selectedValidation?.id,
          signaturePassword: password,
        },
        {
          onSuccess: () => {
            setOpenCode(false);
            onClose();
          },
        }
      );
    }
    if (signatureType === 'factory-manager') {
      createSignFactoryManager.mutate(
        {
          id: selectedValidation?.id,
          signaturePassword: password,
        },
        {
          onSuccess: () => {
            setOpenCode(false);
            onClose();
          },
        }
      );
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${
        isModalOpen
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0 print:pointer-events-auto! print:opacity-100!'
      }`}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] print:hidden!"
        onClick={closeHandler}
      />
      <div
        className={`relative rounded-[15px] bg-white p-3 text-white shadow-2xl transition-all duration-300 print:scale-85 print:shadow-none ${
          isModalOpen
            ? 'translate-y-0 opacity-100 md:scale-105 scale-60'
            : '-translate-y-10 scale-0 opacity-0'
        }`}
      >
        <div
          className="flex flex-col border bg-white text-black"
          style={{ width: '148mm', minHeight: '205mm' }}
        >
          {/* Details-title-logo */}
          <div className="grid grid-cols-4">
            <div className="flex items-center justify-center border-b border-l">
              <img
                src={logoSrc}
                alt="logo"
                className="h-12 w-22 object-contain"
              />
            </div>
            <div className="col-span-2 flex items-center justify-center border-b border-l">
              <h1 className="font-[SamimBold] text-[14px]">
                فرم استعلام صحه گذاری فرایند
              </h1>
            </div>
            <div className="flex flex-col justify-center border-b text-[11px]">
              <p className="space-x-1 border-b pr-2">
                <span className="font-[SamimBold]">کد سند :</span>
                <span className="font-[AvenirLTProHeavy]">F0714</span>
              </p>
              <p className="space-x-1 border-b pr-2">
                <span className="font-[SamimBold]">شماره ویرایش :</span>
                <span className="font-[AvenirLTProHeavy]">01</span>
              </p>
              <p className="space-x-1 pr-2">
                <span className="font-[SamimBold]">تاریخ ویرایش :</span>
                <span className="font-[AvenirLTProHeavy]">1401/10/15</span>
              </p>
            </div>
          </div>
          {/* Number-Date */}
          <div className="grid grid-cols-2">
            <div className="flex items-center space-x-1 pr-2 text-xs">
              <p className="font-[Vazirmatn]">تاریخ :</p>
              <p className="font-[AvenirLTProMedium]">
                {toShamsi(selectedValidation?.formDate)}
              </p>
            </div>
            <div className="flex items-center space-x-1 pr-2 text-xs">
              <p className="font-[Vazirmatn]">شماره :</p>
              <p className="font-[AvenirLTProMedium]">
                {selectedValidation?.formNumber}
              </p>
            </div>
          </div>
          {/* Form */}
          <div className="flex flex-1 flex-col border-t">
            <div>
              <p className="pr-1 font-[Vazirmatn] text-sm font-semibold">
                از : سرپرست تولید
              </p>
              <p className="pr-1 font-[Vazirmatn] text-sm font-semibold">
                به : سرپرست کنترل کیفیت و بسته بندی
              </p>
              <p className="pr-2 text-sm leading-7">
                لطفا نسبت به صحه گذاری تولید خط شماره{' '}
                <span className="border-b border-dashed px-1 font-[AvenirLTProMedium]">
                  {selectedValidation?.productionLine}
                </span>{' '}
                محصول{' '}
                <span className="border-b border-dashed font-[AvenirLTProMedium]">
                  250CC Jam JAR -shrink TO66 (180*30)
                </span>{' '}
                که در تاریخ{' '}
                <span className="border-b border-dashed px-1 font-[AvenirLTProMedium]">
                  {toShamsi(selectedValidation?.changeoverDate)}
                </span>{' '}
                تعویض گشته ، اقدام فرمائید.
              </p>
            </div>
            <div
              className={`relative flex cursor-progress items-center justify-end space-y-2 border-b pb-2 pl-2`}
            >
              <p className="space-x-1 text-xs">
                <span>نام و امضاء سرپرست تولید :</span>
                <span className="font-[Vazirmatn] font-semibold">
                  {selectedValidation?.requesterSignedByFullName}
                </span>
              </p>
              <p>
                {requesterSignature ? (
                  <img
                    src={`data:image/png;base64,${requesterSignature}`}
                    alt="signature"
                    className="absolute bottom-0 left-20 h-30 object-contain"
                  />
                ) : canSignRequester &&
                  !selectedValidation?.isRequesterSigned ? (
                  <button
                    onClick={() => handleOpenSignatureModal('requester')}
                    className="flex cursor-pointer items-center space-x-2 rounded-xl border-r-6 border-r-red-500 bg-black/85 px-2 py-2 text-sm text-white transition-all delay-150 duration-200 hover:-translate-y-0.5 hover:bg-black print:hidden"
                  >
                    <span>ثبت امضاء</span>
                    <LuPencil />
                  </button>
                ) : null}
              </p>
            </div>
            <div className="flex flex-1 flex-col font-[Vazirmatn]">
              <p className="pr-1 text-sm font-semibold">
                از : سرپرست کنترل کیفت و بسته بندی
              </p>
              <p className="pr-1 text-sm font-semibold">به : سرپرست تولید</p>
              <p className="pr-2 text-xs">
                با توجه به آزمون ها انجام شده نتیجه زیر حاصل گردید :
              </p>
              <div className="mx-2 grid grid-cols-6 pt-2">
                <div className="relative col-span-2 h-10 border">
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="100"
                      x2="100"
                      y2="0"
                      stroke="black"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <span className="absolute top-1 left-1 text-xs font-semibold">
                    نتیجه کنترل
                  </span>
                  <span className="absolute right-1 bottom-1 text-xs font-semibold">
                    پارامترهای کنترل
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-center border-t border-b border-l text-xs font-semibold">
                  تایید/عدم تایید
                </div>
                <div className="col-span-3 flex items-center justify-center border-t border-b border-l text-xs font-semibold">
                  توضیحات
                </div>
              </div>
              <div>
                {selectedValidation?.testResults?.map((item, index) => (
                  <div key={item.id} className="mx-2 grid grid-cols-6">
                    <div className="col-span-2 border-r border-b border-l py-1 text-center">
                      {item?.parameter}
                    </div>
                    <div className="col-span-1 flex items-center justify-center border-b border-l">
                      {item?.result === true ? 'تایید' : 'عدم تایید'}
                    </div>
                    <div className="col-span-3 flex items-center justify-center border-b border-l pr-1 text-xs">
                      {item?.description || '__'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mx-1 mt-2 grid grid-cols-3 space-y-3 text-xs">
                <p className="space-x-1">
                  <span>ساعت شروع صحه گذاری :</span>
                  <span>
                    {normalizeTime(selectedValidation?.validationStartTime)}
                  </span>
                </p>
                <p className="space-x-1">
                  <span>ساعت پایان صحه گذاری :</span>
                  <span>
                    {normalizeTime(selectedValidation?.validationEndTime)}
                  </span>
                </p>
                <p className="space-x-1">
                  <span>مدت زمان انحراف :</span>
                  <span>{selectedValidation?.deviationDuration} دقیقه</span>
                </p>
                <p className="space-x-1">
                  <span>تاریخ صحه گذاری :</span>
                  <span>{toShamsi(selectedValidation?.validationDate)}</span>
                </p>
                <p className="space-x-1">
                  <span>طول گرمخانه :</span>
                  <span>{selectedValidation?.warmupDuration} دقیقه</span>
                </p>
                <p className="space-x-1">
                  <span>سرعت زنجیر گرمخانه :</span>
                  <span> {selectedValidation?.annealingChainSpeed}</span>
                </p>
              </div>
              <p className="mx-1 text-sm">
                <span>با توجه به نتایج حاصله تولید خط شماره </span>
                <span className="border-b border-dashed px-1">
                  {selectedValidation?.productionLine}
                </span>
                <span>زمان صحه گذاری مورد تایید</span>
                <span className="border-b border-dashed px-1">
                  {selectedValidation?.isValidationTimeApproved === true
                    ? 'می باشد'
                    : 'نمی باشد'}
                  .
                </span>
              </p>
              <div
                className={`relative flex cursor-progress items-center justify-end space-y-2 border-b pb-1 pl-2`}
              >
                <p className="space-x-1 text-xs">
                  <span>نام و امضاء سرپرست کنترل کیفیت :</span>
                  <span className="font-[Vazirmatn] font-semibold">
                    {selectedValidation?.qcSupervisorSignedByFullName}
                  </span>
                </p>
                <p>
                  {qcSupervisorSignature ? (
                    <img
                      src={`data:image/png;base64,${qcSupervisorSignature}`}
                      alt="signature"
                      className="absolute -bottom-2 left-1/8 h-30 object-contain"
                    />
                  ) : canSignQcSupervisor &&
                    !selectedValidation?.isQCSupervisorSigned ? (
                    <button
                      onClick={() => handleOpenSignatureModal('qc-supervisor')}
                      className="flex cursor-pointer items-center space-x-2 rounded-xl border-r-6 border-r-red-500 bg-black/85 px-2 py-2 text-sm text-white transition-all delay-150 duration-200 hover:-translate-y-0.5 hover:bg-black print:hidden"
                    >
                      <span>ثبت امضاء</span>
                      <LuPencil />
                    </button>
                  ) : null}
                </p>
              </div>
              <div>
                <p className="flex flex-col px-1 pt-0.5 text-sm">
                  <span>
                    در صورت انحراف از زمان صحه گذاری این قسمت تکمیل گردد .
                  </span>
                  <span>
                    علت طولانی شدن زمان صحه گذاری به همراه زمان انجام عملیات
                    اصلاحی :
                  </span>
                </p>
                <p className="flex flex-col space-y-2 py-2 pr-1 text-xs">
                  <span>1-{selectedValidation?.delayReason1}</span>
                  <span>2-{selectedValidation?.delayReason2}</span>
                  <span>3-{selectedValidation?.delayReason3}</span>
                </p>
              </div>
              <div className="mt-auto grid grid-cols-2 text-xs">
                <div
                  className={`relative flex cursor-progress items-center justify-end space-y-2 pb-2`}
                >
                  <p className="space-x-1 text-xs">
                    <span>نام و امضاء سرپرست تولید :</span>
                    <span className="font-[Vazirmatn] font-semibold">
                      {
                        selectedValidation?.finalProductionSupervisorSignedByFullName
                      }
                    </span>
                  </p>
                  <p>
                    {finalProductionSupervisorSignature ? (
                      <img
                        src={`data:image/png;base64,${finalProductionSupervisorSignature}`}
                        alt="signature"
                        className="absolute right-1/3 bottom-0 h-30 object-contain"
                      />
                    ) : canSignFinalProductionSupervisor &&
                      !selectedValidation?.isFinalProductionSupervisorSigned ? (
                      <button
                        onClick={() =>
                          handleOpenSignatureModal(
                            'final-production-supervisor'
                          )
                        }
                        className="flex cursor-pointer items-center space-x-2 rounded-xl border-r-6 border-r-red-500 bg-black/85 px-2 py-2 text-sm text-white transition-all delay-150 duration-200 hover:-translate-y-0.5 hover:bg-black print:hidden"
                      >
                        <span>ثبت امضاء</span>
                        <LuPencil />
                      </button>
                    ) : null}
                  </p>
                </div>
                <div
                  className={`relative flex cursor-progress items-center justify-end space-y-2 pb-2 pl-1`}
                >
                  <p className="space-x-1 text-xs">
                    <span> امضاء مدیریت کارخانه :</span>
                    <span className="font-[Vazirmatn] font-semibold">
                      {selectedValidation?.factoryManagerSignedByFullName}
                    </span>
                  </p>
                  <p>
                    {managerSignature ? (
                      <img
                        src={`data:image/png;base64,${managerSignature}`}
                        alt="signature"
                        className="absolute right-1/3 bottom-0 h-30 object-contain"
                      />
                    ) : canSignManager &&
                      !selectedValidation?.isFactoryManagerSigned ? (
                      <button
                        onClick={() =>
                          handleOpenSignatureModal('factory-manager')
                        }
                        className="flex cursor-pointer items-center space-x-2 rounded-xl border-r-6 border-r-red-500 bg-black/85 px-2 py-2 text-sm text-white transition-all delay-150 duration-200 hover:-translate-y-0.5 hover:bg-black print:hidden"
                      >
                        <span>ثبت امضاء</span>
                        <LuPencil />
                      </button>
                    ) : null}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Code */}
      <div
        className={`fixed inset-0 z-50 flex h-screen items-center justify-center overflow-auto p-4 transition-opacity duration-300 ${
          openCode
            ? 'pointer-events-auto opacity-100 '
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          onClick={() => {
            setOpenCode(false);
          }}
        />
        <div
          className={`no-scrollbar relative flex max-h-[90vh] transform flex-col overflow-auto rounded-[15px] bg-linear-to-b from-[#1c1c1c] to-[#0c0c0c] px-6 py-4 text-white shadow-2xl transition-all duration-300 ${
            openCode
              ? ' translate-y-0 scale-100 opacity-100'
              : '-translate-y-10 scale-0 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between pb-5">
            <h1>کد امضاء</h1>
            <p
              onClick={() => {
                setOpenCode(false);
              }}
              className="5xl:size-12 5xl:text-[35px] flex size-7 cursor-pointer items-center justify-center rounded-lg text-[16px] text-white/50 transition-all delay-75 duration-100 hover:bg-white/10 hover:text-white"
            >
              <span>
                <IoCloseSharp />
              </span>
            </p>
          </div>
          <input
            type="text"
            placeholder="ثبت کدامضاء"
            autoComplete="off"
            name="signaturePassword"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="m-2 w-full rounded-xl bg-white/10 p-3 font-[Samim] text-[18px] text-white outline-none"
          />
          <div className="flex items-center justify-end">
            <button
              onClick={handleSubmitSign}
              className={`cursor-pointer rounded-xl bg-orange-700/95 px-5 py-3 font-[Vazirmatn] text-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 ${password === '' ? 'cursor-not-allowed opacity-50' : ''}`}
            >
              تایید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowFormValidation;
