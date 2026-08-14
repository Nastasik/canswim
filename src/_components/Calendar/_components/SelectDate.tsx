import * as React from "react";
import { getDay } from "../_utils";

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
      <div className={`${className}`}>
        <select value={day} onChange={onChangeDay}>
          {days.map((day: number) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
        <select value={month} onChange={onChangeMonth}>
          {MONTHS.map(({ name, id }: any) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <select value={year} onChange={onChangeYear}>
          {YEARS.map((year: any) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    );
  }
);
