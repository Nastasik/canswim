const getDaysInMonth = (year: any, month: any) =>
  new Date(year, month, 0).getDate();

export const getMonth = ({ year, month }: { year: number; month: number }) => {
  // Пример для февраля 2024 года (високосный год):
  console.log(getDaysInMonth(year, month)); // 29
  // console.log(new Date(year, month, 0))
  const cells = Array.from(
    { length: getDaysInMonth(year, month) },
    (_, i: any) => ({
      day: i + 1,
      name: new Date(year, month, i + 1).getDay(),
    }),
  );
  console.log(cells, "cells");
  let row = 0;
  const sortedCells = cells.reduce((arr: any = [], el: any) => {
    if (el.name === 1) {
      ++row;
    }
    if (!arr[row]) {
      arr[row] = {};
    }
    arr[row][el.name] = el.day;
    return arr;
  }, []);
  console.log(sortedCells, "sortedCells");
  const prevMonthCount = getDaysInMonth(year, month - 1);
  let prevDaysCount = 0;
  // const nextMonthCount = getDaysInMonth(year, month+1);
  console.log(prevMonthCount, "prevMonthCount");
  const arr = Array.from({ length: 7 }, (_, i) => prevMonthCount - i).reverse();
  console.log(arr, "arr");
  arr.forEach((_, i) => {
    if (sortedCells[0][i]) {
      ++prevDaysCount;
    }
    //   if(!sortedCells[0][i]) {
    // //     if(i!=0) {
    // //       console.log(prevDaysCount, 'prevDaysCount')
    // sortedCells[0][i]= arr[prevDaysCount]

    // //     }

    // } else {
    //       prevDaysCount++
    //     }
  });
  arr.forEach((el, i) => {
    if (!sortedCells[0][i]) {
      sortedCells[0][i] = el + prevDaysCount - 1;
    }
  });
  let index = 0;
  let isDay = 0;
  const weekNum = sortedCells.length - 1;
  Array.from({ length: 7 }).map((_, i) => {
    console.log(weekNum, "wee");

    if (!sortedCells[weekNum][i]) {
      if (i != 0) {
        sortedCells[weekNum][i] = index;
      }
      index++;
    } else {
      isDay++;
    }
  });
  if (!sortedCells[weekNum][0]) {
    sortedCells[weekNum][0] = 7 - isDay;
  }
  console.log(sortedCells, "sortedCells2");
  return sortedCells;
};

export const getDay = ({ year, month }: any) =>
  Array.from({ length: getDaysInMonth(year, month) }, (_, i: any) => i + 1);
