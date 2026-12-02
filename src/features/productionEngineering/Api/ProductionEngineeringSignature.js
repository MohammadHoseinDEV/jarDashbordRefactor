import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import API_HOST from '../../../../API/api';

const BASE = `${API_HOST}:5261/api`;

export const useGetSignatureProductionEngineeringForms = () => {
  const { token } = useSelector((s) => s.auth);

  return useQuery({
    queryKey: ['signature-forms', 'production-engineering'],
    queryFn: async () => {
      const res = await axios.get(`${BASE}/form-signatures/forms`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.data;
    },
    enabled: !!token,
    staleTime: Infinity,
  });
};

export const useGetAllSignatureStepsProductionEngineeringForms = () => {
  const { token } = useSelector((s) => s.auth);
  const { data: forms } = useGetSignatureProductionEngineeringForms();

  const results = useQueries({
    queries: (forms || []).map((f) => ({
      queryKey: ['signature-steps', 'production-engineering', f.formType],
      queryFn: async () => {
        const res = await axios.get(
          `${BASE}/form-signatures/${f.formType}/steps`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        return res.data.data;
      },
      enabled: !!token,
      staleTime: Infinity,
    })),
  });

  const map = {};
  (forms || []).forEach((f, i) => {
    map[f.menuName] = results[i]?.data || [];
  });
  return map;
};

// وضعیت امضای یک گزارش
export const useGetSignatureStatusProductionEngineeringForms = (
  formType,
  formId
) => {
  const { token } = useSelector((s) => s.auth);

  return useQuery({
    queryKey: ['signature-status', formType, formId],
    queryFn: async () => {
      const res = await axios.get(
        `${BASE}/form-signatures/${formType}/${formId}/signature-status`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    },
    enabled: !!formType && !!formId && !!token,
  });
};

export const useSignStepProductionEngineeringForms = (formType, formId) => {
  const { token } = useSelector((s) => s.auth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ stepKey, signaturePassword }) => {
      const res = await axios.post(
        `${BASE}/form-signatures/${formType}/${formId}/sign/${stepKey}`,
        { signaturePassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    },
    onSuccess: () => {
      toast.success('مرحله با موفقیت امضا شد');
      queryClient.invalidateQueries({
        queryKey: [
          'signature-status',
          'production-engineering',
          formType,
          formId,
        ],
      });
    },
    onError: (e) => {
      toast.error(e?.response?.data?.message || 'خطا در امضا');
    },
  });
};
