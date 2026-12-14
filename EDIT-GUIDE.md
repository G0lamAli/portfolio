# How to edit your website

Everything you see on the site comes from **one file: `content.js`**.
Open it in VS Code (or Notepad), change the text, **save**, and **refresh** the browser.

> **Golden rules**
> 1. Only change text **inside "quotes"**.
> 2. Don't delete commas `,` or brackets `{ } [ ]`.
> 3. If the page goes blank after an edit, you probably removed a comma or quote. Press **Ctrl+Z** in the editor and try again.

---

## Open the site on your computer

Run this in PowerShell and keep the window open:

```powershell
python -m http.server 5500 --directory D:\Portfolio
```

Then open **http://localhost:5500** in your browser.

---

## Common changes

### Change your headline or intro
```js
headline: ["I edit videos that make brands ", "look good."],
intro: "Video editor and visual content creator from ...",
```
The second part of the headline is shown in blue.

### Hide "Available for new projects"
```js
available: false,
```

### Replace your photo
Put your new photo in `assets/photo/` and change:
```js
photo: "assets/photo/my-new-photo.jpg",
```
A square photo (at least 800 × 800) looks best.

### Add a new video
1. Put the video in `assets/videos/` (for videos **under 50 MB**), and a thumbnail picture in `assets/thumbs/`.
2. In `content.js`, copy one block inside `videos: [ ... ]` and change it:
```js
{
  title: "My New Reel",
  client: "Client name",       // or "Spec Edit" (unpaid showcase) / "Motion Study"
  vertical: true,              // only for 9:16 reels
  length: "0:30",
  thumb: "assets/thumbs/my-new-reel.jpg",
  preview: "assets/previews/my-new-reel.mp4",   // 3-sec hover clip (ask Claude to make it)
  file: "assets/videos/my-new-reel.mp4",
  description: "One line about the video.",
  tools: ["Premiere Pro"]
},
```
**Big videos (over 50 MB):** upload to YouTube as *Unlisted* and use
`youtube: "VIDEO_ID"` instead of `file:` (the ID is the part after `watch?v=`).
Google Drive also works (`drive: "FILE_ID"`) but loads slower.

**Make a thumbnail from your video** (pick the second, e.g. `12`):
```powershell
ffmpeg -ss 12 -i "D:\Portfolio\assets\videos\my-new-reel.mp4" -frames:v 1 "D:\Portfolio\assets\thumbs\my-new-reel.jpg"
```

### Add a "Before / After" button
Put the before/after video in `assets/videos/` and add one line to that video's block:
```js
  before: "assets/videos/my-new-reel-ba.mp4",
```
The popup then shows **Final edit | Before / After** buttons.

### Choose where a video shows
The page sorts videos by itself, in the order of the list in `content.js`:
- The **first wide video** is the big **Featured** one (now: EVX Brand Documentary).
- The **next 2 wide videos** sit next to it.
- **Vertical reels** (`vertical: true`) go in the **Short-form** row (scroll with the arrows).
- Any **other wide videos** are under the "+ more brand videos" button.

To change what shows first, move a block up or down.
Keep it strong: a portfolio is judged by its weakest video. Removed videos are kept in `D:\Portfolio-archive`.

### Add your showreel
Put the file in `assets/videos/` and write its path in `content.js`:
```js
showreel: "assets/videos/showreel.mp4",
```
A **Watch showreel** button appears at the top of the site.

### Add a design
Put the image in `assets/designs/` and add a line inside `designs: [ ... ]`:
```js
{ title: "Eid Sale Poster", client: "Topaz", kind: "Poster", image: "assets/designs/eid-sale.jpg" },
```
Add `wide: true` for landscape images (banners). Square images need nothing extra.

### Change the Instagram reels
Copy the ID from the reel link: `instagram.com/reel/`**`DgPVXAWz61G`**`/`
```js
reels: ["DgPVXAWz61G", "DehnfNbzz3K", "DeSHm2BzvG6"]
```

### Add dates to your experience
```js
period: "2024 – Present",
```

### Change contact details
```js
whatsapp: "8801623886096",   // 880 + number, no + or spaces
email: "golam.alii@outlook.com",
```

---

## Where things are

| Folder / file | What's inside |
|---|---|
| `content.js` | **All text, links, videos and designs. Edit this.** |
| `assets/photo/` | Your photo |
| `assets/videos/` | Small video files |
| `assets/thumbs/` | Video thumbnails |
| `assets/designs/` | Design images (+ the corrected Mobixca packaging) |
| `index.html`, `css/`, `js/` | The design and code. You don't need to touch these. |

Dark mode: visitors click the 🌙 / ☀️ button. The site also follows their phone's setting automatically.

### Link preview (LinkedIn / WhatsApp / Facebook)
The picture people see when you share your link is `assets/share-card.jpg` (1200 × 630).
If your website address changes (for example a new domain), update the 3 addresses
at the top of `index.html` (`canonical`, `og:url`, `og:image`) — or just ask Claude.

### Update your CV
The CV is `assets/Golam-Ali-CV.pdf`. Its source is `cv-source/cv.html` (not shown on the website).
Edit the text there (or ask Claude), then ask Claude to export the PDF again.
