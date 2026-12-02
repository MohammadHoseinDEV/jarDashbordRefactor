import React, { lazy, useState } from 'react';
import { MENU_URL } from '../../../../permission/menuKeys';
import { HashLoader } from 'react-spinners';
import { usePermission } from '../../../../permission/usePermission';
import { useGetProcessValidation } from '../../Api/processValidation';
import { useGetFullAccess } from '../../../../hooks/auth/authApi';
import { useGetCompanies } from '../../../../hooks/company/companiApi';
import useSelectOptions from '../../../dropDown/dropDownHook';
import MobileProcessValidation from '../../components/processValidationInquiry/template/MobileProcessValidation';
import DeleteValidation from '../../components/processValidationInquiry/module/DeleteValidation';

const FormValidation = lazy(
  () =>
    import('../../components/processValidationInquiry/module/FormValidation')
);
const TableValidation = lazy(
  () =>
    import('../../components/processValidationInquiry/template/TableValidation')
);
const ShowFormValidation = lazy(
  () =>
    import('../../components/processValidationInquiry/template/ShowFormValidation')
);
const ProcssValidationHeader = lazy(
  () =>
    import('../../components/processValidationInquiry/template/ProcssValidationHeader')
);

export function useProcessValidationCounts(companyId, enabled) {
  const base = { companyId, page: 1, pageSize: 1 };
  const options = { enabled, staleTime: 60_000 };

  const all = useGetProcessValidation(base, options);
  const confirmed = useGetProcessValidation(
    {
      ...base,
      isRequesterSigned: true,
      isQCSupervisorSigned: true,
      isFinalProductionSupervisorSigned: true,
      isFactoryManagerSigned: true,
    },
    options
  );
  const requester = useGetProcessValidation(
    {
      ...base,
      isRequesterSigned: false,
    },
    options
  );
  const qc = useGetProcessValidation(
    { ...base, isQCSupervisorSigned: false },
    options
  );
  const prod = useGetProcessValidation(
    {
      ...base,
      isFinalProductionSupervisorSigned: false,
    },
    options
  );
  const factory = useGetProcessValidation(
    {
      ...base,
      isFactoryManagerSigned: false,
    },
    options
  );

  return {
    all: all.data?.data?.totalCount ?? 0,
    confirmed: confirmed.data?.data?.totalCount ?? 0,
    requester: requester.data?.data?.totalCount ?? 0,
    qc: qc.data?.data?.totalCount ?? 0,
    prod: prod.data?.data?.totalCount ?? 0,
    factory: factory.data?.data?.totalCount ?? 0,
    isLoading:
      all.isLoading ||
      requester.isLoading ||
      qc.isLoading ||
      prod.isLoading ||
      factory.isLoading,
  };
}

function ProcessValidation() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(null);

  const [filter, setFilter] = useState({
    search: '',
    page: 1,
    pageSize: 10,
    companyId: '',
    isRequesterSigned: null,
    isQCSupervisorSigned: null,
    isFinalProductionSupervisorSigned: null,
    isFactoryManagerSigned: null,
  });

  const [modal, setModal] = useState({
    open: false,
    delete: false,
    valid: null,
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
  } = usePermission(MENU_URL.PROCESS_VALIDATION_INQUERY, 'فرم صحه گذاری');

  const openCreate = guardCreate(() => {
    setModal({ open: true, delete: false, view: false, valid: null });
  });

  const openEdit = guardEdit((valid) => {
    setModal({ open: true, delete: false, view: false, valid });
  });

  const openDelete = guardDelete((valid) => {
    setModal({ open: false, delete: true, view: false, valid });
  });

  const openView = (valid) => {
    setModal({
      open: false,
      delete: false,
      view: true,
      valid,
    });
  };

  const closeModal = () =>
    setModal({ open: false, delete: false, view: false, valid: null });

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
    data: process,
    isLoading,
    isError,
  } = useGetProcessValidation(
    { ...filter, companyId: activeCompanyId },
    { enabled: isPermissionReady }
  );

  const counts = useProcessValidationCounts(activeCompanyId, !!process);

  const totalPages = process?.data?.totalPages ?? 1;
  const totalCount = process?.data?.totalCount ?? 0;

  return (
    <div className="h-screen overflow-hidden rounded-[15px] bg-[#0F090C]/30 text-white">
      <div className="flex h-full flex-col overflow-hidden rounded-[15px] bg-black/70">
        <ProcssValidationHeader
          process={process}
          filter={filter}
          setFilter={setFilter}
          canCreate={canCreate}
          openCreate={openCreate}
          totalCount={totalCount}
          company={company}
          hasDepartmentFilterAccess={hasDepartmentFilterAccess}
          setSelectedCompanyId={setSelectedCompanyId}
          counts={counts}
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
              <TableValidation
                process={process}
                canEdit={canEdit}
                canDelete={canDelete}
                openEdit={openEdit}
                openDelete={openDelete}
                canView={canView}
                openView={openView}
                filter={filter}
              />
            </div>
            <MobileProcessValidation
              process={process}
              canEdit={canEdit}
              canDelete={canDelete}
              openEdit={openEdit}
              openDelete={openDelete}
              canView={canView}
              openView={openView}
              filter={filter}
              counts={counts}
            />
          </div>
        )}
      </div>
      <FormValidation
        isModalOpen={modal.open}
        selectedValidation={modal.valid}
        onClose={closeModal}
      />
      <ShowFormValidation
        isModalOpen={modal.view}
        selectedValidation={modal.valid}
        onClose={closeModal}
      />
      <DeleteValidation
        isModalOpen={modal.delete}
        selectedValidation={modal.valid}
        onClose={closeModal}
      />
    </div>
  );
}

export default ProcessValidation;
