import React from 'react';
import { useFormContext } from 'react-hook-form';
import { IoCloseSharp } from 'react-icons/io5';

function FormIsProcessInstructionJsx({
  closeHandler,
  selectedInstruction,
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

      <form
        onSubmit={handleSubmit(submitHandler)}
        className="flex flex-col gap-5 md:grid md:grid-cols-3"
      >
        
      </form>
    </div>
  );
}

export default FormIsProcessInstructionJsx;
