# CSI website

A concept preview of the website for CSI, Computer Systems Information. The names, news, dates, and research descriptions are samples.

## Open the site

Double-click `index.html`. There is nothing to install.

## Change the content

All news, members, research, and contact details are in `content.js`. Open it in any text editor, change the text between the quotation marks, save, and refresh the page. Keep the commas and quotation marks in place. If the page's sections go blank, one of those is probably missing.

**Add the team photo.** Put the picture in the `images` folder, then set `photo` in the `intro` section:

```js
photo: "images/team.jpg",
```

The space is 3:2 (for example 1500 × 1000 pixels). Other shapes are cropped from the center.

**Edit or add a member.** Find the person in `members`, or copy a whole `{ ... },` block and change it. Square photos work best. If `website` is `""`, the name appears as plain text. To sort people under headings, set `group` to one of the names in `memberGroups`.

**Add news.** Copy a block in `news`, give it a new `id`, and write the date as year-month-day. The home page shows the newest three, and an "All news" link appears when there are more. Headlines open the entry on `news.html`, or the address in `link` if you set one.

**Remove the sample labels.** When the content is real, set `intro.note`, the three `notes`, and `previewNote` to `""`. Once no member uses `sample-profile.html`, delete that file.

## Logo files

In `images`: `logo-blue.svg` (main version), `logo-black.svg` and `logo-white.svg` (single color, for papers and slides), and `favicon.svg`.

## Read aloud

"Read this page" uses the voices built into the visitor's browser and device, so the sound and availability vary. If the browser has no speech support, the page says so. Resuming after a pause repeats the current sentence.

## Files

| File | Purpose |
| --- | --- |
| `content.js` | All editable content |
| `index.html`, `news.html` | Page structure |
| `css/style.css` | Colors, type, and layout |
| `js/site.js` | Places the content on the page |
| `js/read-aloud.js` | Read-aloud controls |
| `docs/` | Screenshots |
