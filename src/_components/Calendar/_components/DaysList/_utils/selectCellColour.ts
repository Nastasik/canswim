type SelectCellColourProps = {
  year: number;
  month: number;
  month2: number;
  year2: number;
  day: number;
  monthSel: number;
  yearSel: number;
  selectedDate: Date;
  selectedDate2: Date;
};

export const selectCellColour = ({
  monthSel,
  yearSel,
  day,
  selectedDate,
  selectedDate2,
}: SelectCellColourProps) =>
  new Date(yearSel, monthSel, day).getTime() === selectedDate.getTime() ||
  new Date(yearSel, monthSel, day).getTime() === selectedDate2.getTime()
    ? "bg-custom-orange"
    : new Date(yearSel, monthSel, day) > selectedDate &&
        new Date(yearSel, monthSel, day) < selectedDate2
      ? "bg-custom-cyan rounded-none"
      : "bg-white";
//new Date(year, month, day).getTime() === selectedDate.getTime() || new Date(year, month, day).getTime() === selectedDate2.getTime() ? "bg-custom-orange" : (new Date(year, month, day) > selectedDate && new Date(year, month, day) < selectedDate2 ? "bg-custom-cyan" : "bg-white")
