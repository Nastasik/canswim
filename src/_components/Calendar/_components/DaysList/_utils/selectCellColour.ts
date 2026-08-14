type SelectCellColourProps = {
  day: number;
  monthSel: number;
  yearSel: number;
  disabled: boolean;
  selectedDate: Date;
  selectedDate2: Date;
};

export const selectCellColour = ({
  disabled,
  monthSel,
  yearSel,
  day,
  selectedDate,
  selectedDate2,
}: SelectCellColourProps) =>
  disabled
    ? "bg-none border-grey border-2 border-solid"
    : new Date(yearSel, monthSel, day).getTime() === selectedDate.getTime() ||
        new Date(yearSel, monthSel, day).getTime() === selectedDate2.getTime()
      ? "bg-custom-green"
      : new Date(yearSel, monthSel, day) > selectedDate &&
          new Date(yearSel, monthSel, day) < selectedDate2
        ? "bg-custom-green-light"
        : "bg-custom-blue-light";
