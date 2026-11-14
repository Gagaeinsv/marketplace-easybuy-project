import React from 'react';
import { useField } from 'formik';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name: string;
  showPasswordToggle?: boolean;
  showPassword?: boolean;
  togglePasswordVisibility?: () => void;
  icon?: React.ReactNode;
  supportingText?: React.ReactNode;
}

export default function TextInput({
  label,
  showPasswordToggle,
  showPassword,
  togglePasswordVisibility,
  icon,
  supportingText,
  ...props
}: TextInputProps) {
  const [field, meta] = useField(props.name);
  const hasError = meta.touched && meta.error;
  const isDisabled = props.disabled;
  const hasValue = Boolean(field.value && String(field.value).length > 0);

  return (
    <div className="w-full flex flex-col gap-[8px]">
      {label && (
        <label htmlFor={props.name} className="block font-dm font-normal text-[16px] leading-[24px] text-black">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          {...field}
          {...props}
          type={showPasswordToggle && showPassword ? 'text' : props.type}
          className={`
            w-full h-[48px] rounded-[8px] px-[12px] py-[12px] font-dm text-[16px] leading-[24px]
            border transition placeholder:text-[#787e86] outline-none
            ${hasError ? 'border-red-500 bg-red-50 text-red-800' : hasValue ? 'border-[#4b43ad] border-[1.5px] bg-white text-[#104c9a]' : 'border-[#e2e2e2] bg-white text-[#104c9a]'}
            ${!hasError && 'focus:border-[#4b43ad] focus:border-[1.5px] focus:shadow-[0px_0px_0px_4px_rgba(78,70,180,0.2)]'}
            ${isDisabled && 'bg-gray-100 cursor-not-allowed text-gray-400'}
            ${showPasswordToggle ? 'pr-10' : ''}
          `}
        />

        {showPasswordToggle && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute top-1/2 right-[12px] -translate-y-1/2 w-[24px] h-[24px] text-[#787e86] hover:text-[#104c9a] flex items-center justify-center cursor-pointer"
          >
            {icon}
          </button>
        )}
      </div>

      {supportingText && !hasError && (
        <div className="px-[12px] font-dm font-normal text-[12px] leading-[16px] text-[#999ca0]">
          {supportingText}
        </div>
      )}

      {hasError && (
        <p className="px-[12px] text-[12px] text-red-600 font-dm leading-[16px]">{meta.error}</p>
      )}
    </div>
  );
}
