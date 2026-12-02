import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useSelector } from 'react-redux';

const BASE_API = `http://localhost:5261/api/ISProcessInstructionForm`;

export const useGetIsProcessInstruction = (
  {
    search,
    page,
    pageSize,
    isCreatorSigned,
    isApproverSigned,
    isManagerSigned,
    companyId,
  } = {},
  options = {}
) => {
  const { token } = useSelector((state) => state.auth);

  return useQuery({
    queryKey: [
      'instuction',
      token,
      search,
      page,
      pageSize,
      isCreatorSigned,
      isApproverSigned,
      isManagerSigned,
      companyId,
    ],
    queryFn: async () => {
      const res = await axios.get(`${BASE_API}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          search,
          page,
          pageSize,
          isCreatorSigned,
          isApproverSigned,
          isManagerSigned,
          companyId,
        },
      });
      return res?.data;
    },
    ...options,
  });
};
