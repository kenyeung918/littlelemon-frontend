import {fetchAPI} from "./api"


export function initializeTimes() {
  return fetchAPI(new Date());
}

export function updateTimes(state, date) {
  return fetchAPI(date);
}