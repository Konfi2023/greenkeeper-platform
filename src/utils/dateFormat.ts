import { format } from "date-fns";

export const getDate = (date: Date | string, seperator?: "dot" | "slash") =>
  format(date, seperator === "dot" ? "yyyy.MM.dd" : "yyyy/MM/dd");
