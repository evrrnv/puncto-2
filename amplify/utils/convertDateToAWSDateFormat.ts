import dayjs from "dayjs";

export const convertDateToAWSDateFormat = (date: Date) => {
  return dayjs(date).format("YYYY-MM-DD");
};
