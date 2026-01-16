import { getAgeDetails } from "../src/utils/dateHelper.js";

test("calculates age correctly", () => {
  const result = getAgeDetails("2000-01-01");
  expect(result.years).toBeGreaterThan(20);
});
