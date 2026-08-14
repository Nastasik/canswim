import * as React from "react";
import { selectCellColour } from "../_utils/selectCellColour";
import { Button } from "@/_components/Button";

type CustomTdProps = {
  cellValue: number;
  selectedDate2: Date;
  selectedDate: Date;
  monthSel: number;
  yearSel: number;
  disabled: boolean;
  onSelectDay: (e: any) => void;
  className?: string;
};

export const CustomTd = React.memo(
  ({
    selectedDate2,
    selectedDate,
    cellValue,
    monthSel,
    yearSel,
    disabled,
    onSelectDay = () => false,
  }: CustomTdProps) => {
    const cellColour = React.useMemo(
      () =>
        selectCellColour({
          monthSel,
          yearSel,
          disabled,
          day: cellValue,
          selectedDate,
          selectedDate2,
        }),
      [cellValue, monthSel, yearSel, selectedDate, selectedDate2, disabled]
    );

    const selectDay = React.useCallback(() => {
      onSelectDay(cellValue);
    }, [cellValue]);

    return (
      <td
        className={`${cellColour} text-center rounded-md inline-block w-9 m-0.5`}
      >
        <Button
          className={`inline-block w-9 p-1.5`}
          onClick={selectDay}
          disabled={disabled}
          size="smm"
          variant="simple"
        >
          {cellValue}
        </Button>
      </td>
    );
  }
);
