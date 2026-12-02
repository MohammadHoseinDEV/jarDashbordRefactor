import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const BASE_API = `http://localhost:5261/api/ProcessValidationInquiryForm`;

export const useGetProcessValidation = (
  {
    search,
    page,
    pageSize,
    companyId,
    isRequesterSigned,
    isQCSupervisorSigned,
    isFinalProductionSupervisorSigned,
    isFactoryManagerSigned,
  } = {},
  options = {}
) => {
  const { token } = useSelector((state) => state.auth);
  return useQuery({
    queryKey: [
      'process',
      token,
      search,
      page,
      pageSize,
      companyId,
      isRequesterSigned,
      isQCSupervisorSigned,
      isFinalProductionSupervisorSigned,
      isFactoryManagerSigned,
    ],
    queryFn: async () => {
      const res = await axios.get(`${BASE_API}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          search,
          page,
          pageSize,
          companyId,
          isRequesterSigned,
          isQCSupervisorSigned,
          isFinalProductionSupervisorSigned,
          isFactoryManagerSigned,
        },
      });
      return res?.data;
    },
    ...options,
  });
};

export const useCreateProcessvalidation = () => {
  const { token } = useSelector((state) => state.auth);
  const queryclient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      return await axios.post(`${BASE_API}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success('گزارش با موفقیت  شد');
      queryclient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت گزارش');
    },
  });
};

export const useUpdateProcessValidation = () => {
  const { token } = useSelector((state) => state.auth);
  const queryclient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => {
      return await axios.put(`${BASE_API}/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success('گزارش با موفقیت ویرایش شد');
      queryclient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت گزارش');
    },
  });
};

export const useDeleteProcessValidation = () => {
  const { token } = useSelector((state) => state.auth);
  const queryclient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id }) => {
      return await axios.delete(`${BASE_API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success('گزارش با موفقیت حذف شد');
      queryclient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در حذف گزارش');
    },
  });
};

export const useCreateSignRequester = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, signaturePassword }) => {
      return await axios.post(
        `${BASE_API}/${id}/sign/requester`,
        {
          signaturePassword,
        },
        { headers: { Authorization: `bearer ${token}` } }
      );
    },
    onSuccess: () => {
      toast.success('امضاء با موفقیت ثبت شد');
      queryClient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت امضاء');
    },
  });
};

export const useCreateSignQcSuperVisor = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, signaturePassword }) => {
      return await axios.post(
        `${BASE_API}/${id}/sign/qc-supervisor`,
        { signaturePassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      toast.success('امضاء با موفقیت ثبت شد');
      queryClient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت امضاء');
    },
  });
};

export const useCreateSignFinalProductionSupervisor = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, signaturePassword }) => {
      return await axios.post(
        `${BASE_API}/${id}/sign/final-production-supervisor`,
        { signaturePassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      toast.success('امضاء با موفقیت ثبت شد');
      queryClient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت امضاء');
    },
  });
};

export const useCreateSignFactoryManager = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, signaturePassword }) => {
      return await axios.post(
        `${BASE_API}/${id}/sign/factory-manager`,
        { signaturePassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => {
      toast.success('امضاء با موفقیت ثبت شد');
      queryClient.invalidateQueries({ queryKey: ['process'] });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در ثبت امضاء');
    },
  });
};
