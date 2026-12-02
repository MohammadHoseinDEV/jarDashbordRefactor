import React, { useState } from 'react';
import { MENU_URL } from '../../../../permission/menuKeys';
import { usePermission } from '../../../../permission/usePermission';
import { useGetFullAccess } from '../../../../hooks/auth/authApi';
import { useGetCompanies } from '../../../../hooks/company/companiApi';
import useSelectOptions from '../../../dropDown/dropDownHook';
import { useGetIsProcessInstruction } from '../../Api/isProcessInstruction';

import ShowFormIsProcessInstruction from '../../components/IsProcessInstruction/module/ShowFormIsProcessInstruction';
import IsProcessInstructionHeader from '../../components/IsProcessInstruction/template/IsProcessInstructionHeader';
import { HashLoader } from 'react-spinners';
import TableInstruction from '../../components/IsProcessInstruction/template/TableInstruction';
import MobileIsProcessInstruction from '../../components/IsProcessInstruction/template/MobileIsProcessInstruction';
import FormIsProcessInstruction from '../../components/IsProcessInstruction/module/FormIsProcessInstruction';

export function useGetIsProcessIsntructionReport(companyId, enabled) {
  const base = { companyId, page: 1, pageSize: 1 };
  const options = { enabled, staleTime: 60_000 };

  const all = useGetIsProcessInstruction(base, options);
  const confirmed = useGetIsProcessInstruction(
    {
      ...base,
      isCreatorSigned: true,
      isApproverSigned: true,
      isManagerSigned: true,
    },
    options
  );
  const creator = useGetIsProcessInstruction(
    {
      ...base,
      isCreatorSigned: false,
      isApproverSigned: null,
      isManagerSigned: null,
    },
    options
  );
  const approver = useGetIsProcessInstruction(
    {
      ...base,
      isCreatorSigned: true,
      isApproverSigned: false,
      isManagerSigned: null,
    },
    options
  );
  const manager = useGetIsProcessInstruction(
    {
      ...base,
      isCreatorSigned: true,
      isApproverSigned: true,
      isManagerSigned: false,
    },
    options
  );

  return {
    all: all.data?.data?.totalCount ?? 0,
    confirmed: confirmed.data?.data?.totalCount ?? 0,
    producer: creator.data?.data?.totalCount ?? 0,
    verifier: approver.data?.data?.totalCount ?? 0,
    factory: manager.data?.data?.totalCount ?? 0,
    isLoading:
      all.isLoading ||
      confirmed.isLoading ||
      creator.isLoading ||
      approver.isLoading ||
      manager.isLoading,
  };
}

function IsProcessInstruction() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);

  const [filter, setFilter] = useState({
    search: '',
    page: 1,
    pageSize: 10,
    companyId: '',
    isCreatorSigned: null,
    isApproverSigned: null,
    isManagerSigned: null,
  });

  const [modal, setModal] = useState({
    open: false,
    delete: false,
    view: false,
    inst: null,
  });

  const {
    canCreate,
    canEdit,
    canDelete,
    canView,
    guardCreate,
    guardEdit,
    guardDelete,
    guardView,
  } = usePermission(MENU_URL.IS_PROCESS_INSTRUCTION, 'فرم پارامترهای ماشین IS');

  const openCreate = guardCreate(() => {
    setModal({ open: true, delete: false, view: false, inst: null });
  });

  const openEdit = guardEdit((inst) => {
    setModal({ open: true, delete: false, view: false, inst });
  });

  const openDelete = guardDelete((inst) => {
    setModal({ open: false, delete: true, view: false, inst });
  });
  const openView = (inst) => {
    setModal({ open: false, delete: false, view: true, inst });
  };

  const closeModal = () =>
    setModal({ open: false, delete: false, view: false, inst: null });

  const {
    data: permission,
    isSuccess: isPermissionReady,
    isError: isPermissionError,
  } = useGetFullAccess();

  const findCompany = permission?.companies?.[0]?.id;
  const findDepartment = permission?.departments?.[0]?.id;
  const hasDepartmentFilterAccess =
    permission?.isGlobalAccess === false && permission?.departments?.length > 0;

  const { data: companyData } = useGetCompanies({
    departmentId: findDepartment,
    pageSize: 999999999,
  });

  const company = useSelectOptions(
    companyData?.companies,
    'انتخاب شرکت',
    selectedCompanyId
  );
  const activeCompanyId = selectedCompanyId || findCompany;

  const {
    data: instruction,
    isLoading,
    isError,
  } = useGetIsProcessInstruction(
    { ...filter, companyId: activeCompanyId },
    { enabled: !!activeCompanyId }
  );
  const totalCount = instruction?.data?.totalCount ?? 0;

  const counts = useGetIsProcessIsntructionReport(
    activeCompanyId,
    !!instruction
  );

  return (
    <div className="h-screen overflow-hidden rounded-[15px] bg-[#0F090C]/30 text-white">
      <div className="flex h-full flex-col overflow-hidden rounded-[15px] bg-black/70">
        <IsProcessInstructionHeader
          instruction={instruction}
          filter={filter}
          setFilter={setFilter}
          canCreate={canCreate}
          openCreate={openCreate}
          company={company}
          hasDepartmentFilterAccess={hasDepartmentFilterAccess}
          setSelectedCompanyId={setSelectedCompanyId}
          counts={counts}
          totalCount={totalCount}
        />

        {isError || isPermissionError ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center space-y-5 text-[30px]">
            خطا در دریافت اطلاعات 😟
          </div>
        ) : !isPermissionReady || isLoading ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center space-y-5">
            <HashLoader color="#ffffff" size={80} speedMultiplier={1.5} />
            <p className="pt-10 text-[20px]">لطفا منتظر بمانید😎</p>
          </div>
        ) : (
          <div className="no-scrollbar 4xl:mt-5 flex min-h-0 w-full overflow-x-hidden overflow-y-auto">
            <div className="mx-3 hidden sm:block md:w-full">
              <TableInstruction
                instruction={instruction}
                canEdit={canEdit}
                canDelete={canDelete}
                openEdit={openEdit}
                openDelete={openDelete}
                canView={canView}
                openView={openView}
                filter={filter}
              />
            </div>
            <MobileIsProcessInstruction
              instruction={instruction}
              canEdit={canEdit}
              canDelete={canDelete}
              openEdit={openEdit}
              openDelete={openDelete}
              canView={canView}
              openView={openView}
              filter={filter}
            />
          </div>
        )}
      </div>

      <FormIsProcessInstruction
        isModalOpen={modal.open}
        selectedValidation={modal.inst}
        onClose={closeModal}
      />

      <ShowFormIsProcessInstruction
        isModalOpen={modal.view}
        selectedInstruction={modal.inst}
        onClose={closeModal}
      />
    </div>
  );
}

export default IsProcessInstruction;
