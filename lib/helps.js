import randomstring from "randomstring";
import moment from "moment";
import "moment/locale/id";

moment.locale("id");

export function dateFormatAgo(date) {
  return moment(date).startOf("day").fromNow();
}

export function dateFormatLong(date) {
  return moment(date).format("LLLL");
}

export function dateFormatShort(date) {
  return moment(date).format("LLL");
}

export function dateOnlyFormat(date) {
  return moment(date).format("LL");
}

export function timeOnlyFormat(date) {
  return moment(date).format("LT");
}

export function dateGetDay(date) {
  return moment(date).format("dddd");
}

export function dateGetMonth(date) {
  return moment(date).format("MMMM");
}

export function dateGetYear(date) {
  return moment(date).format("YYYY");
}

export function dateGetDate(date) {
  return moment(date).format("Do");
}

export const delay = (delayInms) => {
  return new Promise((resolve) => setTimeout(resolve, delayInms));
};

export function generateUniqueID() {
  return randomstring.generate({
    length: 20,
    charset: "alphanumeric",
  });
}
