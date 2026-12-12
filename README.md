# Syed Asif weds Sania Begum – Wedding Invitation

A mobile-first animated invitation: curtains open, envelope, letter, March 2027 calendar,
Nikah + Valima cards with map links, countdown, share buttons.

## Publish on GitHub Pages (free)
1. Sign in at github.com and click **New repository**. Name it e.g. `wedding`, set it to **Public**, click Create.
2. Unzip this folder on your phone/computer. In the new repo click **Add file → Upload files**
   and drag in `index.html`, `style.css`, `script.js`, `og-image.png` (and this README). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   Branch: `main`, Folder: `/ (root)`, then **Save**.
4. After 1–2 minutes your link is live: `https://YOUR-USERNAME.github.io/wedding/`
5. Share that link on WhatsApp (there is also a Share button inside the invite).

## So the WhatsApp preview shows the picture
Open `index.html`, find the `og:image` line and change it to your full link, e.g.
`https://YOUR-USERNAME.github.io/wedding/og-image.png`

## Easy edits
- `script.js` top block (`CONFIG`): countdown time, venue names, map links, timings,
  and an optional WhatsApp RSVP number (leave `""` to hide RSVP).
- `index.html`: the letter wording, the names, the dates.
- `style.css`: colours are at the top (`--red`, `--gold`, `--cream`).
