/**
 * Calendar age between two dates.
 * Months are borrowed when the day has not been reached yet, and years when
 * the month has not been reached yet, so the result is never off by a period.
 */
function calculateAge(birth, today) {
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    // A birth day such as the 31st is counted from the end of a shorter month.
    const daysInPreviousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days = today.getDate() + Math.max(daysInPreviousMonth - birth.getDate(), 0);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

/** Reads yyyy-mm-dd as a local date, so the day never shifts with the time zone. */
function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setFullYear(year);
  return date;
}

function toInputValue(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

if (typeof document !== 'undefined') {
  const input = document.getElementById('date');
  const message = document.getElementById('message');
  input.max = toInputValue(new Date());

  document.getElementById('ageForm').addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = '';

    if (!input.value) {
      message.textContent = 'Please enter your date of birth.';
      return;
    }
    if (input.value > input.max) {
      message.textContent = 'The date of birth cannot be in the future.';
      return;
    }

    const age = calculateAge(parseLocalDate(input.value), new Date());
    document.getElementById('years').textContent = age.years;
    document.getElementById('months').textContent = age.months;
    document.getElementById('days').textContent = age.days;
  });
}

if (typeof module !== 'undefined') {
  module.exports = { calculateAge, parseLocalDate };
}
