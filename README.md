# Age Calculator

A small web page that works out your exact age in years, months and days from your date of birth. Built with plain HTML, CSS and JavaScript.

## Features

- Exact calendar age, including short months and leap years
- Clear messages when the date is missing or in the future
- Works on phones and desktops, and with a keyboard

## Run it

Open `index.html` in any modern browser. Nothing needs to be installed.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page content |
| `style.css` | Design |
| `script.js` | Age calculation and form handling |

## How the age is calculated

The script subtracts the birth date from today's date one unit at a time. If the day of the month has not been reached yet, it borrows the days of the previous month. If the month has not been reached yet, it borrows a year.

## Changes

See [CHANGELOG.md](CHANGELOG.md) for what changed and why.

## License

[MIT](LICENSE)
