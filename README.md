# 🧳 Travel Money Tracker

A mobile-friendly website for splitting travel costs with friends. It's hosted free on GitHub Pages, and with Firebase connected, everyone on a tour sees the same data live on their own phone.

**Live site:** https://prantopodder98.github.io/travel-money-tracker/

## Features
- **Create a tour**: tour name, place, number of people and their names, plus a currency
- **Add transactions**: name, amount, date, who paid (dropdown), and who it's split between (everyone by default)
- **Already settled up** switch: for a cost that was paid back on the spot. It stays in the list but is left out of settle up.
- **Expenses list**: each transaction shows who paid and what each person owes for it. At the bottom are each person's total share and total paid.
- **Settle up page**: what each person paid, their fair share, and the fewest payments needed to make everyone even
- **Mark paid**: records a payback without changing any transaction or totals. You can undo it.
- **Live sync and share links** (with Firebase): send the link, and everyone can view and edit the same tour
- **Light and dark theme**, multiple tours, and JSON backup (export and import)

## Install on your phone
It installs like a normal app, with its own icon, full screen and no browser bar.
- **Android (Chrome):** open the site, go to the **Tour** page and tap **📲 Install app**. You can also use the ⋮ menu → **Install app** / **Add to Home screen**.
- **iPhone (Safari):** open the site, tap **Share ⬆︎** → **Add to Home Screen** → **Add**.

The app opens without internet using your last saved data, and it syncs again once you're back online.

## How the data is stored
| Mode | Where the data lives | Who sees it |
|---|---|---|
| Firebase not set up (`firebase-config.js` is `null`) | Only in your browser | Only you, on that browser |
| Firebase set up | Your free Firebase database, with a copy saved in the browser | Anyone you send the tour's share link to |

When you connect Firebase, any tours already in your browser are uploaded automatically.

## Setting up Firebase (free, about 5 minutes)
1. Go to **https://console.firebase.google.com** and sign in with a Google account.
2. Click **Create a project**. Name it something like `travel-money-tracker`. You can turn Google Analytics off.
3. In the left menu, open **Build → Firestore Database** and click **Create database**.
   - Location: pick one near you, such as `europe-west2 (London)`.
   - Choose **Start in production mode**.
4. Open the **Rules** tab, delete what's there, paste everything from [`firestore.rules`](firestore.rules), and click **Publish**.
5. Click the ⚙️ gear icon, then **Project settings**. Under **Your apps**, click the **`</>`** (Web) icon and give it a nickname. Leave "Firebase Hosting" unticked and click **Register app**.
6. Copy the `firebaseConfig = { ... }` block it shows you.
7. Open [`firebase-config.js`](firebase-config.js) in this repo, click the ✏️ pencil to edit, replace `null` with your config, and commit.

After about a minute, reload the site. The header will show **☁️ Synced**.

### Sharing a tour
Open a tour and tap the 🔗 button, or go to **Tour → Share link**, then send the link to your friends. Opening the link adds the tour to their phone, and from then on everyone's changes appear straight away.

### Is it safe?
- The Firebase config keys are meant to be public. They only identify your project.
- Each tour has a long random ID. The security rules let anyone **with the link** open and edit that tour, but nobody can list or browse other tours.
- So treat a tour link like a shared Google Doc link, and only send it to your group.
- The free Firebase plan allows 50,000 reads and 20,000 writes per day, far more than a group of friends will use.

## How splitting works
Every transaction is split equally between the people you tick. Amounts are calculated in pence, so rounding never loses money. Balance = paid − share for every transaction not marked as already settled. Recorded paybacks then reduce what's still owed. The Settle up page has two ways to show who pays whom (the choice is saved with the tour):
- **Fewest payments:** debts are combined, so the biggest debtor pays the biggest creditor until everyone is even.
- **Pay directly:** each person pays back exactly what they owe each other person.

Both leave everyone with exactly the same amount.

## Files
- `index.html`: the whole app (HTML, CSS and JavaScript)
- `firebase-config.js`: your Firebase settings (`null` means this device only)
- `firestore.rules`: database security rules to paste into Firebase
- `data/trips.json`: demo tour, loaded only when Firebase isn't set up
- `manifest.webmanifest`, `sw.js`, `icons/`: app icon and installable mobile app (PWA) support
