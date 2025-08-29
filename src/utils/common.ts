export const addDaysToDay = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};
