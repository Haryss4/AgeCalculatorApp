export function getAgeDetails(dobInput) {
  const dob = moment(dobInput);
  const now = moment();

  const years = now.diff(dob, 'years');
  dob.add(years, 'years');

  const months = now.diff(dob, 'months');
  dob.add(months, 'months');

  const days = now.diff(dob, 'days');

  return { years, months, days };
}
