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
      <label className={`${className} flex flex-col my-2`}>
        {label && <span className="text-sm">{label}</span>}
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="inline-block placeholder:text-white rounded-lg bg-custom-orange-light px-3 py-2 outline-none ring-sky-300 w-full transition focus:ring-2"
          placeholder={placeholder}
        />
      </label>
    );
  }
);
