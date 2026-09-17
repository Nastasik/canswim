import * as React from "react";
import { getDay } from "../_utils";
import { CustomSelect } from "./SelectDate/_components/CustomSelect";

type SelectDateProps = {
  day: number;
  year: number;
  month: number;
  onChangeMonth: (e: any) => void;
  onChangeYear: (e: any) => void;
  onChangeDay: (e: any) => void;
  className?: string;
};

const MONTHS = [
  { name: "Январь", id: 0 },
  { name: "Февраль", id: 1 },
  { name: "Март", id: 2 },
  { name: "Апрель", id: 3 },
  { name: "Май", id: 4 },
  { name: "Июнь", id: 5 },
  { name: "Июль", id: 6 },
  { name: "Август", id: 7 },
  { name: "Сентябрь", id: 8 },
  { name: "Октябрь", id: 9 },
  { name: "Ноябрь", id: 10 },
  { name: "Декабрь", id: 11 },
];

const YEARS = ["2025", "2026"];

export const SelectDate = React.memo(
  ({
    className = "",
    day,
    year,
    month,
    onChangeDay = () => false,
    onChangeMonth = () => false,
    onChangeYear = () => false,
  }: SelectDateProps) => {
    console.log("SelectDate");
    const days = React.useMemo(() => getDay({ year, month }), [year, month]);

    return (
      <div
        className={`${className} border-1 border-solid border-custom-grey-dark bg-custom-grey-light px-2 py-0.5 rounded-lg`}
      >
        <CustomSelect options={days} value={day} onChange={onChangeDay} />
        <CustomSelect options={MONTHS} value={month} onChange={onChangeMonth} />
        <CustomSelect options={YEARS} value={year} onChange={onChangeYear} />
      </div>
    );
  }
);
