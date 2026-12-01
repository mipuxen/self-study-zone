<p align="center">
  <img src="docs/screenshot.png" alt="Bruce Luxury Rent Car screenshot" width="100%" />
</p>

<h1 align="center">Bruce Luxury Rent Car</h1>

<p align="center">
  A luxury car rental web app built with <b>Node.js, Express and EJS</b>
</p>

This is my **self-study zone**: for every lesson of the Devex MIT-A12 course, I build the lesson project in my course repo, then build a bigger version here to practice the same ideas wider and deeper.

## Features

- **Fleet:** 6 luxury cars (Mercedes S-Class, BMW 7 Series, Range Rover, Porsche 911, Tesla Model S, G 63) with photos, class, seats, engine and price per day
- **Quick select:** "Shu mashinani tanlash" opens the form with that car already selected (`req.query`)
- **Booking form:** name, phone, car, pickup date, number of days, plus extras (driver +$50/day, insurance +$20/day)
- **Server-side price:** total = (car price + extras) × days
- **Bookings list:** delete one booking or clear all
- **Privacy:** customer names and phone numbers are masked on the public page
- **Messages:** success and error messages after every action

## Tech stack

| Part | Tool |
| --- | --- |
| Runtime | Node.js |
| Server | Express |
| Templates | EJS (server-side rendering) |
| Dev tool | nodemon |

## Getting started

```bash
git clone https://github.com/mipuxen/self-study-zone.git
cd self-study-zone
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Method | What it does |
| --- | --- | --- |
| `/` | GET | Renders the page; `?car=` preselects a car, `?msg=` shows a message |
| `/book` | POST | Validates the form, calculates the total, saves the booking |
| `/delete` | POST | Deletes one booking by `id` |
| `/reset` | POST | Deletes all bookings |

Every POST ends with `res.redirect("/?msg=...")`, so the page reloads with fresh data.
Bookings live in a server array and reset when the server restarts. A database comes in later lessons.

## Project structure

```
self-study-zone/
├── data/
│   └── fleet.js        # car list, shared with module.exports
├── public/             # files the browser downloads directly
│   ├── images/         # car photos
│   └── style.css
├── views/
│   └── home.ejs        # page template rendered by the server
├── server.js           # entry, views and routing code
└── package.json
```

## What I practiced

- Express server structure: entry, session, views and routing code
- `express.static("public")`: the file `public/images/car.jpeg` is served at `/images/car.jpeg`
- GET vs POST, `req.query` and `req.body`
- Form data is always text, so numbers need `Number()`; a checked checkbox sends `"on"`
- EJS tags: `<% %>` runs code, `<%= %>` prints a value
- `res.render()`, `res.redirect()` and `res.json()`
- Node modules with `module.exports` and `require()`
- Git workflow: `add`, `commit`, `push`

## Note

Car photos are used only for learning purposes and belong to their owners.

## Author

**Khoshimov Shukhratbek** · AI Agentic Software Engineer (in progress)
GitHub: [@mipuxen](https://github.com/mipuxen)
