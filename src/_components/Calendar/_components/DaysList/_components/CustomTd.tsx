import * as React from "react";
import { selectCellColour } from "../_utils/selectCellColour";

type CustomTdProps = {
  cellValue: number;
  selectedDate2: Date;
  selectedDate: Date;
  month: number;
  year: number;
  month2: number;
  year2: number;
  monthSel: number;
  yearSel: number;
  onSelectDay: (e: any) => void;
  className?: string;
};

export const CustomTd = React.memo(
  ({
    selectedDate2,
    selectedDate,
    month,
    year,
    month2,
    year2,
    cellValue,
    monthSel,
    yearSel,
    onSelectDay = () => false,
  }: CustomTdProps) => {
    React.useEffect(() => {
      console.log(
        new Date(yearSel, monthSel, cellValue),
        selectedDate,
        "selectedDate!!!"
      );
      console.log(
        new Date(yearSel, monthSel, cellValue),
        selectedDate2,
        "selectedDate!!22"
      );
    }, []);

    const cellColour = React.useMemo(
      () =>
        selectCellColour({
          year,
          monthSel,
          yearSel,
          month,
          day: cellValue,
          selectedDate,
          selectedDate2,
          month2,
          year2,
        }),
      [
        cellValue,
        monthSel,
        yearSel,
        year,
        month,
        month2,
        year2,
        selectedDate,
        selectedDate2,
      ]
    );

    const selectDay = React.useCallback(() => onSelectDay(cellValue), []);

    return (
      <td
        onClick={selectDay}
        className={`${cellColour} text-center rounded-md border-2 border-solid border-black-200 inline-block w-9 p-1 m-0.5`}
      >
        {cellValue}
      </td>
    );
  }
);
