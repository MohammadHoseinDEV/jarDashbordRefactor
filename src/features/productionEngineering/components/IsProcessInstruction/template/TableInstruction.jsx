import React from 'react';
import { FiCalendar } from 'react-icons/fi';
import { toShamsi } from '../../../../../Time/date';
import ActionInstruction from './ActionInstruction';

function TableInstruction({
  instruction,
  canEdit,
  canDelete,
  openEdit,
  openDelete,
  canView,
  openView,
  filter,
}) {
  return (
    <div className="mt-3 hidden md:block">
      <table className="relative w-full table-fixed border-separate border-spacing-y-0">
        <thead className="sticky top-0 bg-[#0b0c12] text-white/70">
          <tr className="4xl:text-[25px] md:text-sm 2xl:text-base">
            <th className="4xl:py-5 rounded-tr-[10px] border-t border-r border-b border-white/30 py-3 max-2xl:py-2">
              ردیف
            </th>
            <th className="border-t border-b border-white/30">تاریخ ثبت فرم</th>

            <th className="border-t border-b border-white/30">نام محصول </th>
            <th className="border-t border-b border-white/30">شماره خط</th>

            <th className="border-t border-b border-white/30">شماره فرم </th>
            <th className="rounded-tl-[10px] border-t border-b border-l border-white/30">
              عملیات
            </th>
          </tr>
        </thead>
        <tbody>
          {instruction?.data?.items?.length > 0 ? (
            instruction?.data?.items?.map((e, index) => {
              return (
                <tr key={e.id} className="text-center">
                  <td className="size-5 border-b border-white/20">
                    <p className="4xl:text-[20px] m-auto w-fit rounded-[10px] border border-white/10 bg-[#131720] px-2 py-1 font-[AvenirLTProMedium] text-white/70 md:text-xs 2xl:text-base">
                      {index + 1}
                    </p>
                  </td>
                  <td className="border-b border-white/20">
                    <div className="flex items-center justify-center space-x-2">
                      <p className="text-[20px] text-[#863515]">
                        <FiCalendar />
                      </p>
                      <p className="font-[AvenirLTProBook] text-white">
                        {toShamsi(e?.date)}
                      </p>
                    </div>
                  </td>
                  <td
                    dir="ltr"
                    className="4xl:text-[28px] border-b border-white/20 font-[AvenirLTProHeavy] text-white md:text-xs 2xl:text-base"
                  >
                    {e?.productName}
                  </td>
                  <td className="size-5 border-b border-white/20">
                    <p className="4xl:text-[20px] mx-auto w-fit rounded-[10px] border border-white/10 bg-[#131720] px-5 py-1 font-[AvenirLTProMedium] text-white/70 md:text-xs 2xl:text-base">
                      {e?.lineNumber}
                    </p>
                  </td>
                  <td className="border-b border-white/20 px-3 py-5">
                    <p className="rounded-[10px] border border-[#32a3de]/40 bg-[#182228] font-[AvenirLTProBook] text-[#32a3de]">
                      {e?.formNumber}
                    </p>
                  </td>

                  <td className="border-b border-white/20">
                    <ActionInstruction
                      instruction={e}
                      canEdit={canEdit}
                      openEdit={openEdit}
                      openDelete={openDelete}
                      canDelete={canDelete}
                      canView={canView}
                      openView={openView}
                    />
                    {/* <ActionValidation
                      process={e}
                      canEdit={canEdit}
                      openEdit={openEdit}
                      openDelete={openDelete}
                      canDelete={canDelete}
                      canView={canView}
                      openView={openView}
                    /> */}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={6}
                className="border-b border-white/20 py-10 text-center text-white/60 md:text-sm 2xl:text-base"
              >
                {filter?.search
                  ? `نتیجه‌ای برای «${filter?.search}» پیدا نشد`
                  : 'گزارشی ثبت نشده است'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TableInstruction;
