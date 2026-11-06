import React, { InputHTMLAttributes, memo } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  className?: string;
};

export const Input = memo(
  ({
    type = "text",
    placeholder,
    className,
    value,
    label,
    onChange = () => false,
  }: InputProps) => {
    console.log("Input");
    return (
      <label className={`${className} flex font-bold flex-col my-2`}>
        {label && (
          <span className="text-md text-custom-grey-dark mb-2">{label}</span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="inline-block placeholder:text-black rounded-lg bg-custom-orange-light px-3 py-2 outline-none ring-custom-blue w-full transition focus:ring-2"
          placeholder={placeholder}
        />
      </label>
    );
  }
);
