import * as React from "react";
// import { SelectDate } from "./_components/SelectDate";
import { DaysList } from "./_components/DaysList/DaysList";
import { getMonth } from "./_utils";
import { SelectDate } from "./_components/SelectDate";

type IconCard2Props = {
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

export const Calendar = React.memo(({ className = "" }: IconCard2Props) => {
  const [year, setYear] = React.useState(2026);
  const [month, setMonth] = React.useState(7);
  const [year2, setYear2] = React.useState(2026);
  const [month2, setMonth2] = React.useState(7);
  const [yearSel, setYearSel] = React.useState(2026);
  const [monthSel, setMonthSel] = React.useState(7);
  // const [daySel, setDaySel] = React.useState<Date>();
  const [days, setDays] = React.useState([]);
  // const [selectedDay, setSelectedDay] = React.useState(new Date().getDate());
  // const [selectedDay2, setSelectedDay2] = React.useState(new Date().getDate()+1);
  //  const [month, setMonth] = React.useState("");
  const [selectedDate, setSelectedDate] = React.useState<Date>();
  const [selectedDate2, setSelectedDate2] = React.useState<Date>();

  React.useEffect(() => {
    setSelectedDate(new Date(year, month, new Date().getDate()));
    setSelectedDate2(new Date(year2, month2, new Date().getDate()));
    setDays(getMonth({ year, month }));
  }, []);

  // const selectDay = (day: number) => {
  //   if(day< selectedDay2) {
  //     setSelectedDay(day);
  //   } else {
  //     setSelectedDay2(day);
  //   }
  // };

  // const selectDay = React.useCallback((day: number) => {
  //   const curr = new Date(year, month, day);
  //   const curr2 = new Date(year2, month2, day);
  //   console.log(curr, 'curr')
  //   console.log(selectedDate2, 'selectedDate2')
  //   if(selectedDate2 && selectedDate) {
  //   if(curr>curr2) {
  //     if(curr < selectedDate2) {
  //       setSelectedDate(curr);
  //     } else {
  //       setSelectedDate2(curr);
  //   }} else {
  //     if(curr2 < selectedDate2) {
  //       setSelectedDate(curr2);
  //     } else {
  //       setSelectedDate2(curr2);
  //     }
  //   }}
  // }, [selectedDate2, selectedDate, year, month, year2, month2]);
  const selectDay = React.useCallback(
    (day: number) => {
      console.log(year2, "====y2");
      console.log(year, " ===y");
      if (month == month2 && year == year2) {
        const curr = new Date(year, month, day);
        console.log(curr, "====");
        if (selectedDate2 && day < selectedDate2?.getDate()) {
          setSelectedDate(curr);
        } else {
          setSelectedDate2(curr);
        }
      } else {
        const curr = new Date(yearSel, monthSel, day);
        console.log(curr, "dddd");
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
      const curr = new Date(year, month, target.value);
      // setDays(getMonth({year, month}));
      // setMonthSel(month);
      // setYearSel(year);
      setSelDate({ year, month });
      setSelectedDate(curr);
    },
    [year, month]
  );

  const selectMonth = React.useCallback(
    ({ target }: any) => {
      setMonth(target.value);
      setSelDate({ year, month: target.value });
      // setMonthSel(target.value);
      // setYearSel(year);
      // setDays(getMonth({year, month: target.value}));
      setSelectedDate(
        (prevDate) =>
          prevDate && new Date(year, target.value, prevDate.getDate())
      );
    },
    [year]
  );

  const selectYear = React.useCallback(
    ({ target }: any) => {
      setYear(target.value);
      setSelDate({ year: target.value, month });
      // setYearSel(target.value);
      // setMonthSel(month);
      // setDays(getMonth({year: target.value, month}));
      setSelectedDate(
        (prevDate) =>
          prevDate && new Date(target.value, month, prevDate.getDate())
      );
    },
    [month]
  );

  const selectDayWithSelect2 = React.useCallback(
    ({ target }: any) => {
      const curr = new Date(year2, month2, target.value);
      setSelDate({ year: year2, month: month2 });
      // setDays(getMonth({year: year2, month: month2}));
      setSelectedDate2(curr);
      // setMonthSel(month2);
      // setYearSel(year2);
    },
    [year2, month2]
  );

  const selectMonth2 = React.useCallback(
    ({ target }: any) => {
      setMonth2(target.value);
      setSelDate({ year: year2, month: target.value });
      // setMonthSel(target.value);
      // setYearSel(year2);
      // setDays(getMonth({year: year2, month: target.value}));
      setSelectedDate2(
        (prevDate) =>
          prevDate && new Date(year2, target.value, prevDate.getDate())
      );
    },
    [year2]
  );

  const selectYear2 = React.useCallback(
    ({ target }: any) => {
      setYear2(target.value);
      setSelDate({ year: target.value, month: month2 });
      // setYearSel(target.value);
      // setMonthSel(month2);
      // setDays(getMonth({year: target.value, month: month2}));
      setSelectedDate2(
        (prevDate) =>
          prevDate && new Date(target.value, month2, prevDate.getDate())
      );
    },
    [month2]
  );

  return (
    <div
      className={`${className} flex flex-col justify-center items-center p-2 w-[680px]`}
    >
      <div className={`${className} flex`}>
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
        -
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
          month={month}
          year={year}
          month2={month2}
          year2={year2}
          selectedDate2={selectedDate2}
          selectedDate={selectedDate}
          onSelectDay={selectDay}
        />
      )}
      {/* <table>
        <thead>
          <tr>
              {columns.map(({ name, id }) => {
                return <th key={id}>{name}</th>  
              })}
          </tr>
        </thead>
        <tbody>
          {days.map((item: any, i: number) => 
            <tr key={i} >{
              columns.map(({id}: any) => {
                console.log(selectedDate, 'new Date(year, month, item[id])');
              return <td key={item[id]} onClick={() => selectDay(item[id])} className={`${selectCellColour({year, month, day: item[id], selectedDate, selectedDate2})}`} >{item[id]}</td>})}
            </tr>)})
        </tbody>
      </table> */}
    </div>
  );
});
