import * as React from "react";

type CustomSelectProps = {
  value: number;
  options: MonthsProps[] | number[] | string[];
  onChange: (e: any) => void;
  className?: string;
};

type MonthsProps = { name: string; id: number };

export const CustomSelect = React.memo(
  ({
    className = "",
    value,
    options,
    onChange = () => false,
  }: CustomSelectProps) => {
    return (
      <select
        className={`${className} text-sm bg-custom-grey-light text-custom-grey-dark`}
        value={value}
        onChange={onChange}
      >
        {options.map((option: any) => (
          <option key={option?.id ?? option} value={option.name ?? option}>
            {option?.name ?? option}
          </option>
        ))}
      </select>
    );
  }
);
