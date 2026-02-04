export const addWeeksToDate = (dob, weeks) => {
  const date = new Date(dob);
  date.setDate(date.getDate() + weeks * 7);
  return date;
};

export const formatDate = (date) =>
  date.toLocaleDateString("en-GB"); // DD/MM/YYYY

export const getStatus = (dueDate) => {
  const today = new Date();
  if (dueDate < today) return "Overdue";
  return "Upcoming";
};
