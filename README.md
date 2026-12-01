# Wedding Planner

A private wedding planner and coordinator. Static site, deployed on Vercel.

- **Home**: countdown, progress on tasks, budget, guests and vendors, and what is next.
- **Checklist**: tasks grouped by how far out they are; due dates count back from the wedding date.
- **Budget**: planned, actual and paid per category, against the total budget.
- **Guests**: one row per household, seats, RSVP, meal, table.
- **Vendors**: who is booked, what they cost, what is still owed and when.
- **Day Of**: the run of the day, printable.
- **Settings**: names, date, venue, budget, backup and restore.

## How it stores data

Everything is saved in the browser (localStorage). Nothing personal is in this repo or on the server.
Use Settings, Download backup, to move the plan to another device.

## Files

- `index.html`, `css/style.css`, `js/app.js`: the site.
- `js/seed.js`: the starting checklist, budget categories, vendor list and day-of template.

## Deploy

`git push origin main`, then `npx --yes vercel deploy --prod --yes`.
