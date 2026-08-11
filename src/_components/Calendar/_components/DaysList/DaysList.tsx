import * as React from "react";
import { CustomTd } from "./_components/CustomTd";

type DaysListProps = {
  days: any[];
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

const columns = [
  { name: "Пн", id: 1 },
  { name: "Вт", id: 2 },
  { name: "Ср", id: 3 },
  { name: "Чт", id: 4 },
  { name: "Пт", id: 5 },
  { name: "Сб", id: 6 },
  { name: "Вс", id: 0 },
];

export const DaysList = React.memo(
  ({
    className = "",
    days,
    selectedDate2,
    selectedDate,
    month,
    year,
    month2,
    year2,
    monthSel,
    yearSel,
    onSelectDay = () => false,
  }: DaysListProps) => {
    console.log("DaysList");
    console.log(days, "days");
    return (
      <table>
        <thead>
          <tr>
            {columns.map(({ name, id }) => (
              <th className="inline-block w-9 p-1 m-0.5" key={id}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map((item: any, i: number) => (
            <tr key={`${item.day}${item.name}${i}`}>
              {columns.map(({ id }: any, i: number) => (
                <CustomTd
                  key={`${item[id]}${i}`}
                  cellValue={item[id]}
                  monthSel={monthSel}
                  yearSel={yearSel}
                  selectedDate2={selectedDate2}
                  selectedDate={selectedDate}
                  month={month}
                  year={year}
                  month2={month2}
                  year2={year2}
                  onSelectDay={onSelectDay}
                />
              ))}
            </tr>
          ))}
          )
        </tbody>
      </table>
    );
  }
);
