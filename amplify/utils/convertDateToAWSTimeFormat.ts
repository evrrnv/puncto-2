import dayjs from "dayjs";

export const convertDateToAWSTimeFormat = (date: Date) => {
  return dayjs(date).format("HH:mm:ss.sss");
};
