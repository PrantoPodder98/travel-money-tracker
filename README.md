# 🧳 Travel Money Tracker

A mobile-friendly website for splitting travel costs with friends. No server, no login: it's one HTML file that runs on GitHub Pages.

## Features
- **Create a tour**: tour name, place, number of people and their names, plus a currency
- **Add transactions**: name, amount, date, who paid (dropdown), and who it's split between (everyone by default)
- **Expenses list**: each transaction shows who paid and what each person owes for it. At the bottom are each person's total share and total paid.
- **Settle up page**: what each person paid, their fair share, and the fewest payments needed to make everyone even
- **Mark paid**: records a payback without changing any transaction or totals. You can undo it.
- **Light and dark theme** (follows your phone's setting at first)
- **Multiple tours**
- **JSON data**: export, import, or ship a default file with the repo

## Put it on GitHub Pages
1. Create a new public repository on GitHub, for example `travel-money-tracker`.
2. Upload `index.html`, `README.md` and the `data/` folder.
3. Go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, choose branch `main` and folder `/ (root)`, then click **Save**.
4. After a minute the site will be live at `https://<your-username>.github.io/travel-money-tracker/`.

## How data storage works
GitHub Pages only serves files. A website can't write back into your repository, so:

- While you use the app, everything is saved as JSON in your **browser's storage**. It stays after you close the tab, but each phone or browser keeps its own copy.
- **Export JSON** downloads `trips.json`. You can back it up or send it to friends, who load it with **Import JSON**.
- If `data/trips.json` exists in the repo, a **first-time visitor** gets it as their starting data. To share a tour with your group, export it, replace `data/trips.json` in the repo with the new file, and commit.

The repo is public, so anyone can see what's in `data/trips.json`. Delete or empty that file if you don't want your trip shared. The included file is a demo tour.

## How splitting works
Every transaction is split equally between the people you tick. Amounts are calculated in pence, so rounding never loses money. Balance = paid − share. The Settle page pairs the biggest debtor with the biggest creditor until everyone is even.
