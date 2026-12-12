# Режеп марафоны — app

A 30-day marathon app. It works on GitHub Pages, saves data in **your own Firebase**, can be **added to the phone home screen**, and sends results to a **Google Sheet** for the admin.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `config.js` | **Your settings** (Firebase keys, Sheet link, admin code). Change only this file. |
| `manifest.json`, `sw.js`, `icons/` | Make the app installable and work offline |
| `firestore.rules` | Security rules for Firebase (paste into Firebase console) |
| `google-sheet-script.gs` | Code for the Google Sheet (paste into Apps Script) |

---

## Step 1 — Firebase (database)

1. Go to https://console.firebase.google.com → **Add project** → any name (for example `rajab-marathon`). Google Analytics: you can turn it off.
2. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save.**
3. **Build → Firestore Database → Create database** → choose a location (for example `eur3` or `asia-south1`) → **Start in production mode**.
4. In Firestore open the **Rules** tab, delete everything, paste the text from `firestore.rules`, click **Publish**.
5. Click the gear ⚙️ → **Project settings** → **Your apps** → web icon `</>` → name it → **Register app**. You see `firebaseConfig = { ... }`.
6. Copy those values into `config.js` → `FIREBASE_CONFIG`.

## Step 2 — Google Sheet (results for admin)

1. Create a new Google Sheet (for example "Марафон нәтижелері").
2. Menu **Extensions → Apps Script**. Delete the old code. Paste all of `google-sheet-script.gs`. Click **Save** 💾.
3. **Deploy → New deployment** → ⚙️ **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** → **Authorize access** → choose your Google account → *Advanced* → *Go to project* → **Allow**.
4. Copy the **Web app URL** (ends with `/exec`) → paste into `config.js` → `SHEET_WEBAPP_URL`.
5. Copy the Sheet's own link (from the browser address bar) → `config.js` → `SHEET_URL`.

The app makes two tabs: **Group 1** and **Group 2**. One row per person. The row updates a few seconds after the person marks something.

> If you change the script later: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** (the URL stays the same).

## Step 3 — Admin code

In `config.js` change `ADMIN_CODE` to your own word. On your phone, open the site once like this:

```
https://botashik.github.io/REPO-NAME/?admin=YOUR_CODE
```

After that, the 🔒 **Admin** tab shows on that phone: the table, a **Google Sheet** button, and a **CSV** download.
(The code is visible in the page source, so it is only a simple lock, not strong security. The admin page shows the same scores everyone sees in the rating.)

## Step 4 — GitHub Pages

1. On GitHub: **New repository** → name (for example `rajab-marathon`) → **Public** → Create.
2. **Add file → Upload files** → drag in **all** files and the `icons` folder → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → **Save**.
4. Wait 1–2 minutes. Your link: `https://botashik.github.io/rajab-marathon/`
5. Firebase: **Authentication → Settings → Authorized domains → Add domain** → `botashik.github.io`.

## Step 5 — Send the link

People open the link and:

- **iPhone (Safari):** Share ⬆️ → **Add to Home Screen**.
- **Android (Chrome):** the app shows an **Install** button, or menu ⋮ → **Add to Home screen / Install app**.

The app also shows a small hint about this at the bottom of the screen.

---

## Notes

- **Offline:** people can mark without internet. Data is saved on the phone and sent when internet comes back.
- **Each phone = one person.** If someone clears the browser or uses a new phone, they get a new row. (Their old row stays.)
- **Updating the app:** after you change `index.html` or `config.js`, also change `CACHE = 'rajab-v1'` in `sw.js` to `'rajab-v2'` (then `v3`…), so phones get the new version.
- **Free plan:** Firebase Spark (free) is enough for a group of friends.
