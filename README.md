# Favour & Benedict - Wedding Invitation Website

White wedding: **Saturday, 2nd January 2027**, Holy Mass 9:00 AM, St. Theresa Catholic Church, Abakaliki.
Traditional marriage: **Wednesday, 30th December 2026**, 1:00 PM.
Live address (assumed): https://gocportfolio.github.io/fb2026/

## 1. What is in the folder

| File | What it is |
|---|---|
| `index.html` | The invitation page |
| `styles.css` | Colours (top of file) and all design |
| `script.js` | **CONFIG at the very top = all names, dates, venues, story, bank details, phone numbers.** Do not edit below it. |
| `qr.js` | Makes the guest QR code (no internet needed) |
| `checkin.html` + `checkin.js` | The arrival-day check-in desk for your coordinators |
| `google-apps-script.gs` | Saves RSVPs into a Google Sheet and verifies QR codes |
| `assets/` | Photos, florals, music, icons, link-preview image |

## 2. Editing text
Open `script.js`. Everything is in the `CONFIG` block at the top. Change the words between the quotes and save.
Lines marked `TO CONFIRM` are placeholders for you to check: tagline, reception address, gift message.

## 3. Photos (placeholders for now)
The three stock photos you chose are used everywhere until your real ones are ready.
- `assets/hero-1.webp`, `hero-2.webp`, `hero-3.webp`: the sliding photos at the top.
- `assets/envelope-card.webp`: the photo that slides out of the envelope (about 6:7 portrait, 900px wide).
- `assets/gallery-N.webp` (full, 900-1400px wide) and `gallery-N-sm.webp` (thumbnail, 480-640px wide). Add more photos by adding lines to `gallery` in CONFIG.
- The Our Story photos and the footer photo reuse the gallery thumbnails (change the paths in CONFIG).
Keep the file names, or change the names in `index.html` / CONFIG. Use WebP, keep each under about 150KB.
Note: the three current pictures are stock images found online. Replace them with your own before sharing widely.

## 4. RSVP + QR entry pass: Google Sheet setup
1. Create a new Google Sheet (name it e.g. "Wedding RSVPs").
2. Click **Extensions > Apps Script**. Delete anything in the editor and paste the whole of `google-apps-script.gs`.
3. **Change `ADMIN_KEY`** near the top to a secret word only your coordinators will know. Click Save.
4. Click **Deploy > New deployment > type: Web app**. Execute as: **Me**. Who has access: **Anyone**. Click Deploy and approve the permissions.
5. Copy the **Web app URL** and paste it into `CONFIG.rsvp.endpoint` in `script.js`. (A URL is already in there from your message. If you deployed an older script before, you must paste this new script in and choose **Deploy > Manage deployments > Edit > Version: New version**, otherwise QR codes will not be recorded.)
6. Open the website, submit a real test RSVP. A row must appear in the sheet, in a tab called **RSVPs**. Delete the test row afterwards.
Every time you change the script: **Deploy > Manage deployments > pencil > Version: New version > Deploy**.

**What guests get:** when someone chooses "Joyfully accept", a unique code (like `FB-K7QM-3XRD`) is made, saved in the sheet, and shown to them as a QR entry pass with buttons to download it or share it. It is also remembered on their phone. Guests who decline get a thank-you only.
**Sheet columns:** Timestamp, Code, Name, Phone, Attending, Guests, Message, Checked In, Checked In At.

## 5. Arrival day: checking guests in
Open `https://gocportfolio.github.io/fb2026/checkin.html` on the coordinators' phones (keep this link private; it is not linked from the invitation).
1. Type the staff key (the `ADMIN_KEY`) once. The phone remembers it.
2. Scan the guest's QR with the **normal phone camera**: it opens the check-in page with the code filled in. (On Android Chrome you can also press "Scan QR with camera".) You can also type the code.
3. The screen shows: **green = valid** (name, number of guests) with a "Check in this guest" button; **amber = already checked in** (with the time); **red = not found or declined**.
4. Checking in writes "YES" and the time into the sheet and tints the row green. A second scan of the same QR shows amber.
The key is typed on the phone and never stored in the website files.

## 6. Link preview (WhatsApp / Facebook / Twitter)
The preview picture is `assets/og-image-2.jpg` (the closed green envelope). The description is fixed: "You are invited to celebrate our union in marriage."
Four places contain the full web address in `index.html`: `canonical`, `og:url`, `og:image` and `twitter:image`. If your address changes, update all four.
To refresh old cached previews: rename the image (e.g. `og-image-3.jpg`, update the two image lines), or share the link with `?v=2` on the end, then use the Facebook Sharing Debugger (developers.facebook.com/tools/debug) and press **Scrape Again**.

## 7. Music
`assets/music.mp3` is the song you supplied, compressed (about 1.5MB). It starts when a guest taps the seal; the speaker button (top right) mutes it and remembers the choice. Only use music you are licensed to use. To replace it, make a smaller file with:
`ffmpeg -i your-song.mp3 -b:a 48k assets/music.mp3`

## 8. Free hosting
**GitHub Pages:** upload everything in this folder (not the folder itself) to your repository `GOCPortfolio/fb2026` (branch `main`, root). Then **Settings > Pages > Source: Deploy from a branch > main / (root) > Save**. After a minute the site is live at https://gocportfolio.github.io/fb2026/ .
**Netlify:** drag the folder onto app.netlify.com/drop. **Vercel:** import the repository or run `vercel` in the folder.
**Custom domain:** in your domain provider add the host's DNS records (GitHub Pages: four `A` records to 185.199.108.153, .109.153, .110.153, .111.153 and a `CNAME` for `www` to `gocportfolio.github.io`), then add the domain in the host's settings. Then update the four web addresses in `index.html` and `CONFIG.site.url` (this one also controls the QR code link, so change it before guests RSVP).

## 9. Personal guest links
Add `?guest=Name` to the link to greet someone on the envelope and card and pre-fill the RSVP name.
Spaces become `%20`, `&` becomes `%26`. Example: `https://gocportfolio.github.io/fb2026/?guest=Chief%20and%20Mrs%20Okeke`
Testing: add `?nointro` to skip the envelope.

## 10. Still to confirm / replace
- Tagline ("Favoured By Love") - placeholder.
- Reception address as Google Maps shows it, and the Traditional venue pin (CONFIG > venues > `mapQuery`, or paste a `mapsUrl`).
- Parent lines: the card does not say whose father is whose; I took Mr. Okemini Okpuru Anigor-oke as the bride's father and Late Mr. Nnanna Nwonumara Udeze as the groom's. Mothers are not named.
- Gift message (default wording used).
- Real couple photos (replace the 3 placeholders).
- `ADMIN_KEY` in the Apps Script.
