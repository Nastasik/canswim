import * as React from "react";
// import { SelectDate } from "./_components/SelectDate";
import { DaysList } from "./_components/DaysList/DaysList";
import { getMonth } from "./_utils";
import { SelectDate } from "./_components/SelectDate/SelectDate";

type IconCard2Props = {
  className?: string;
};

export const Calendar = React.memo(({ className = "" }: IconCard2Props) => {
  console.log("Calendar");
  const [year, setYear] = React.useState(2026);
  const [month, setMonth] = React.useState(7);
  const [year2, setYear2] = React.useState(2026);
  const [month2, setMonth2] = React.useState(7);
  const [yearSel, setYearSel] = React.useState(2026);
  const [monthSel, setMonthSel] = React.useState(7);
  const [days, setDays] = React.useState([]);
  const [selectedDate, setSelectedDate] = React.useState<Date>();
  const [selectedDate2, setSelectedDate2] = React.useState<Date>();

  React.useEffect(() => {
    setSelectedDate(new Date(year, month, new Date().getDate()));
    setSelectedDate2(new Date(year2, month2, new Date().getDate()));
    setDays(getMonth({ year, month }));
  }, []);

  const selectDay = React.useCallback(
    (day: number) => {
      console.log(year2, "====y2");
      console.log(year, " ===y");
      console.log(month2, "====m2");
      console.log(month, " ===m");
      console.log(monthSel, "====msel");
      console.log(day, " day");
      if (month == month2 && year == year2) {
        const curr = new Date(year, month, day);
        console.log(curr, "curr====");
        if (selectedDate2 && day < selectedDate2?.getDate()) {
          setSelectedDate(curr);
        } else {
          setSelectedDate2(curr);
        }
      } else {
        const curr = new Date(yearSel, monthSel, day);
        console.log(curr, "curr dddd");
        if (monthSel === month) {
          setSelectedDate(curr);
        } else {
          setSelectedDate2(curr);
        }
      }
    },
    [monthSel, yearSel, selectedDate2, selectedDate, year, month, year2, month2]
  );

  const setSelDate = React.useCallback(({ year, month }: any) => {
    setDays(getMonth({ year, month }));
    setMonthSel(month);
    setYearSel(year);
  }, []);

  const selectDayWithSelect = React.useCallback(
    ({ target }: any) => {
      const curr = new Date(year, month, Number(target.value));
      setSelDate({ year, month });
      setSelectedDate(curr);
    },
    [year, month]
  );

  const selectMonth = React.useCallback(
    ({ target }: any) => {
      const currMonth = Number(target.value);
      setMonth(currMonth);
      setSelDate({ year, month: currMonth });
      setSelectedDate(
        (prevDate) => prevDate && new Date(year, currMonth, prevDate.getDate())
      );
      console.log(monthSel, "====msel2");
      console.log(currMonth, "====currMonth");
    },
    [year]
  );

  const selectYear = React.useCallback(
    ({ target }: any) => {
      const currYear = Number(target.value);
      setYear(currYear);
      setSelDate({ year: currYear, month });
      setSelectedDate(
        (prevDate) => prevDate && new Date(currYear, month, prevDate.getDate())
      );
    },
    [month]
  );

  const selectDayWithSelect2 = React.useCallback(
    ({ target }: any) => {
      const curr = new Date(year2, month2, Number(target.value));
      setSelDate({ year: year2, month: month2 });
      setSelectedDate2(curr);
    },
    [year2, month2]
  );

  const selectMonth2 = React.useCallback(
    ({ target }: any) => {
      const currMonth = Number(target.value);
      setMonth2(currMonth);
      setSelDate({ year: year2, month: currMonth });
      setSelectedDate2(
        (prevDate) => prevDate && new Date(year2, currMonth, prevDate.getDate())
      );
    },
    [year2]
  );

  const selectYear2 = React.useCallback(
    ({ target }: any) => {
      const currYear = Number(target.value);
      setYear2(currYear);
      setSelDate({ year: currYear, month: month2 });
      setSelectedDate2(
        (prevDate) => prevDate && new Date(currYear, month2, prevDate.getDate())
      );
    },
    [month2]
  );

  return (
    <div
      className={`${className} flex flex-col justify-center items-center p-2 mb-5`}
    >
      <div className={`${className} flex mb-3`}>
        {selectedDate && (
          <SelectDate
            day={selectedDate.getDate()}
            month={month}
            year={year}
            onChangeYear={selectYear}
            onChangeDay={selectDayWithSelect}
            onChangeMonth={selectMonth}
          />
        )}
        <span className={`${className} text-custom-grey`}>---</span>
        {selectedDate2 && (
          <SelectDate
            day={selectedDate2.getDate()}
            month={month2}
            year={year2}
            onChangeYear={selectYear2}
            onChangeDay={selectDayWithSelect2}
            onChangeMonth={selectMonth2}
          />
        )}
      </div>
      {selectedDate2 && selectedDate && (
        <DaysList
          monthSel={monthSel}
          yearSel={yearSel}
          days={days}
          selectedDate2={selectedDate2}
          selectedDate={selectedDate}
          onSelectDay={selectDay}
        />
      )}
    </div>
  );
});
