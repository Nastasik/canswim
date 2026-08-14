const getDaysInMonth = (year: number, month: number) =>
  new Date(
    month == 0 ? year - 1 : year,
    month == 0 ? (month = 11) : month + 1,
    0
  ).getDate();

export const getMonth = ({ year, month }: { year: number; month: number }) => {
  const cells = Array.from(
    { length: getDaysInMonth(year, month) },
    (_, i: any) => ({
      day: i + 1,
      name: new Date(year, month, i + 1).getDay(),
    })
  );

  let row = 0;
  const sortedCells = cells
    .reduce((arr: any = [], el: any) => {
      if (el.name === 1) {
        ++row;
      }
      if (!arr[row]) {
        arr[row] = {};
      }
      arr[row][el.name] = { day: el.day, disabled: false };
      return arr;
    }, [])
    .filter((el: any) => Boolean(el));

  const prevMonthCount = getDaysInMonth(year, month - 1);
  let prevDaysCount = 0;
  const arr = Array.from({ length: 7 }, (_, i) => prevMonthCount - i).reverse();
  arr.forEach((_, i) => {
    if (sortedCells[0] && sortedCells[0][i]) {
      ++prevDaysCount;
    }
  });
  arr.forEach((el, i) => {
    if (!sortedCells[0][i]) {
      sortedCells[0][i] = { day: el + prevDaysCount - 1, disabled: true };
    }
  });

  let index = 0;
  let isDay = 0;
  const weekNum = sortedCells.length - 1;
  Array.from({ length: 7 }).map((_, i) => {
    if (!sortedCells[weekNum][i]) {
      if (i != 0) {
        sortedCells[weekNum][i] = { day: index, disabled: true };
      }
      index++;
    } else {
      isDay++;
    }
  });
  if (!sortedCells[weekNum][0]) {
    sortedCells[weekNum][0] = { day: 7 - isDay, disabled: true };
  }
  console.log(sortedCells, "sortedCells2");
  return sortedCells;
};

export const getDay = ({ year, month }: any) =>
  Array.from({ length: getDaysInMonth(year, month) }, (_, i: any) => i + 1);
