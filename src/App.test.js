import { initializeTimes, updateTimes } from "./bookingUtils";

test("initializeTimes returns an array", () => {
  const result = initializeTimes();

  expect(Array.isArray(result))
    .toBe(true);
});

test("updateTimes returns an array", () => {
  const result =
    updateTimes([], new Date());

  expect(Array.isArray(result))
    .toBe(true);
});