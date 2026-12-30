# Our Lady of the Most Holy Trinity Chapel — website

The website of Our Lady of the Most Holy Trinity Chapel (Corpus Christi, Texas), rebuilt as a
[Jekyll](https://jekyllrb.com) site so it can be hosted for free on GitHub Pages. The design
follows the Chapel's existing site: brown header and hero band, the bulletins' type (PT Serif for
text, Baskerville for headings, the Grenze Gotisch blackletter for the Chapel's name), and the slide-in menu. Everything is plain text files; there is no database.

## Preview on your Mac

1. Double-click `start-site.command`. It installs the Ruby gems the first time, builds the
   site and opens http://127.0.0.1:4000/ in your browser. Leave its window open while you work;
   pages refresh automatically when you save a file.
2. Or, in Terminal: `bundle install` once, then `bundle exec jekyll serve --livereload`.

Requires Ruby 3.2 (the `.ruby-version` file selects it automatically when rbenv is installed).

## Where things are

| Path | What it holds |
| --- | --- |
| `_config.yml` | Site name, tagline, address, phone, email, main color, hosting address |
| `_data/schedule.yml` | **Holy Latin Mass schedule** (home page) |
| `_data/notices.yml` | Chapel News: the "Updated" line, the video cards at its top and short notices |
| `_data/liturgical_year.yml` | The Liturgical Year: the day's saint or feast video (home page, under Latest Sermon) |
| `_data/featured.yml` | Featured Content cards: other videos, conference recordings, links (the latest sermon has its own section, from `sermons.yml`, with `home_videos:` under it) |
| `_data/sermons.yml` | **Media page** (`/sermons/`): recordings of the Holy Latin Mass, the chapel's sermon videos (newest first), Bishop Pivarunas' sermons and lectures, and the MP3 sermons, in groups |
| `_data/prayer.yml` | Prayer Intentions, buttons under them (the Indulgences PDF) and the quotes under them |
| `_data/devotions.yml` | Devotions cards: videos, prayers, the Pledge of Modesty |
| `_data/about.yml` | The summaries below the chapel's story on the About page (Bishop Thuc, Bishop Carmona, Bishop Pivarunas, the CMRI, Submission to the Magisterium, Our Lady of Fatima) |
| `_data/true_papacy.yml` | The three parts of the True Papacy page and the talks and writings summarized in each |
| `_data/navigation.yml` | The menus: the main menu (the row of links, and the ☰ menu on phones) and the footer links |
| `_data/navigation_es.yml`, `_data/navigation_vi.yml`, `_data/navigation_ja.yml`, `_data/navigation_it.yml` | The same menus for the Spanish, Vietnamese, Japanese and Italian pages (keep them in step) |
| `_data/i18n.yml` | The small words of the layout (buttons, labels, "Next Holy Latin Mass" …) in English, Spanish, Vietnamese, Japanese and Italian |
| `_data/resources.yml` | **Resources page** (`/resources/`): its sections and their cards (documents of this site and links to other websites) |
| `_documents/` | One file per document: creeds, catechisms, papal documents, Fatima, etc. (listed on the Resources page) |
| `index.html` | Home page layout, the Chapel News text and the "New to the Chapel?" text |
| `about.html`, `contact-us.html`, `donation.html`, `dress-code.html`, `parish-registration.html`, `calendar.html` | The other pages |
| `resources.html`, `sermons.html`, `404.html` | The Resources page, Media page, not-found page |
| `es/` | The Spanish pages (`/es/`): the home page and the Spanish twins of the pages above; see "The Spanish pages" |
| `vi/` | The Vietnamese pages (`/vi/`): the home page and the Vietnamese twins of the pages above; see "The Vietnamese pages" |
| `ja/` | The Japanese pages (`/ja/`): the home page and the Japanese twins of the pages above; see "The Japanese pages" |
| `it/` | The Italian pages (`/it/`): the home page and the Italian twins of the pages above; see "The Italian pages" |
| `_layouts/`, `_includes/`, `_sass/` | The theme: page skeletons, reusable pieces, styles |
| `assets/img`, `assets/fonts`, `assets/js` | Images, web fonts, menu script (the PDFs and MP3s are on Google Drive, see "MP3s and PDFs on Google Drive") |
| `.github/workflows/jekyll.yml` | Builds and publishes the site on GitHub Pages |
| `archive/static-version.zip` | The earlier plain-HTML version, kept for reference |

## Everyday edits

**Wording:** on the site, always write **Holy Latin Mass** (and **Holy Latin Masses**), not
"Mass", "Holy Mass" or "Latin Mass". For example: "Holy Latin Mass Schedule", "After the
Holy Latin Mass: Adoration and Benediction". Leave quoted texts by other authors (papal
documents, the Profession of Faith, Bishop Thuc's declaration) and the titles of outside
resources exactly as written. Write **Sacraments** (Spanish: Sacramentos) with a capital S,
except in those quoted texts.

- **Mass times**: edit `_data/schedule.yml`. Each Mass is a block with `date`, `time`, `feast`,
  `celebrant` (the priest) and an optional `note`. Add or remove blocks as needed.
  Every card says "Confessions and Rosary 30 minutes before Holy Latin Mass" (since
  December 4, 2026): that line is `confessions_rosary` near the top of the file, written
  once for all Masses. To give one Mass its own times instead, add `confessions` and/or
  `rosary` to its block (for example `confessions: "7:00 AM"`). Each priest's email and cell phone go once in the `priests` list in the same
  file (`name`, `email`, `phone`): every Mass whose `celebrant` is spelled exactly like that
  `name` shows "Email · Cell phone" under the priest's name. `email` can be an address or a
  web address (cmri.org's contact form for that priest). A Mass can also list `sermons` (each with `title`, `by`, `text` and `url`, the MP3's
  Google Drive link or another web address; see "MP3s and PDFs on Google Drive" below), shown at the bottom of its card in that order, each
  with a "Listen (MP3)" button. When you delete that Mass's block, its sermons leave the
  page too, so move any you want to keep to `_data/sermons.yml` (the Media page).
  The **Next Holy Latin Mass** box at the top of the home page reads this list and shows the first
  Mass that hasn't happened yet, and under it any others later that same day (since December
  24, 2026, for the two of Christmas Day). To show a Mass of another day there too, under the
  next one, add `also_next: true` to it (since December 25, 2026, for that Sunday under
  Saturday's); its date is shown with it. Once every Mass listed is in the past, the box says the
  times are being updated and asks visitors to call. Write dates and times as the existing entries
  do (`"Sunday, November 8, 2026"`, `"8:00 AM"`) so the box can tell which Mass is next.
  To flag a change, add `label: "UPDATE:"` to that Mass: the word appears in red in front of
  "Next Holy Latin Mass" in the box while that Mass is the next one.
  To make a Mass stand out, add `highlight: "Holy Day of Obligation"` (or other short words):
  they appear in a brown pill above the date, on its card and in the box. Delete it to hide it.
  A Mass can also have a `devotion` (a `title` and a `url`), shown as a link under the feast,
  on its card and in the box: for example the First Saturday Immaculate Heart of Mary
  Devotion, linked to `/documents/our-ladys-fatima-message/#first-saturday-devotion`
  (item 11 of Our Lady's Fatima Message). Delete it to hide the line.
  The **Bulletins** under the Mass cards are `bulletins:` in the same file: a `title` (the
  Sunday or feast) and `files`, each a button with `title`, `url` and `lang` (the bulletin's language,
  such as `es`; none for English), English first, then Spanish. Upload
  each week's PDFs to the chapel's Google Drive, folder `public` → `pdf` (named like
  `bulletin-2026-11-29-english.pdf`), share them and paste their links as the `url`s (see
  "MP3s and PDFs on Google Drive" below), then remove last week's from that folder.
  Under them, `hymns:` makes a button for each recording of that Sunday's hymns: a `title`, an
  optional `subtitle` and a `url` (for a YouTube video, `?t=500` at the end starts it 500 seconds
  in, at the hymn). Their heading is `hymns_title` ("Hymns for This Sunday"; for a feast on
  a weekday, "Hymns for This Holy Day"). Write `hymns: []` for none.
  The box under the Mass cards (the San Antonio mission notice) is `notice:` at the top of
  the same file. Delete it, or leave it empty, to hide the box.
  The line in italics under **Next Holy Latin Mass** and under the schedule heading is `motto:`
  at the top of the same file (since December 24, 2026). Type a `+` for a small cross: in a
  word it stands for the letter t (`Chris+mas`, `+rue`). Each language has its own (`motto_es`,
  `motto_vi`, `motto_ja`, `motto_it`): change them together, or delete all five to hide the line.
  For urgent news such as a cancellation, `alert:` (also at the top of the file) shows a red
  box in two places: at the very top of the home page, above the Next Holy Latin Mass card,
  and right under the schedule heading. Delete it, or leave it empty, once it no longer
  applies; both boxes disappear.
- **Home page sections**, top to bottom: the Next Holy Latin Mass card with the chapel's
  name, address, phone, email and a "Church Calendar" button, Latest
  Sermon, The Liturgical Year, the Holy Latin Mass schedule, New to the Chapel?, Chapel
  News, Featured Content, Prayer Intentions, Devotions, The Papacy and Catholic Unity (the
  open letter and a True Papacy button), and a Donate band with the PayPal button.
- **Vocations Weekend button**: in Chapel News in `index.html`, after the Men’s Retreat button
  (since December 13, 2026; before that in its own band near the top of the page), opening the CMRI
  Sisters' Vocations Weekend page on cmri.org. To take it down, delete its line. The
  "Indulgences Granted for the Faithful Departed" button (a PDF on the website of Immaculate
  Conception Catholic Church in Sartell, Minnesota) was in that band until December 1, 2026; it is now under the second prayer
  intention (`buttons:` in `_data/prayer.yml`: `after`, the intention's number, `title`
  and `url`).
- **The altar photo at the top of the home page** is `assets/img/hero.jpg`. To change it,
  replace that file with another picture of the same name (a JPEG with no location data;
  a picture saved from a chat or a message usually has none), and describe the new picture
  in the `alt="…"` text in `_includes/hero.html`, for those who can't see it. In the same
  line, change the `?v=…` after `hero.jpg` (to that day's date, say): browsers that saved
  the old photo keep showing it until its address changes.
- **Chapel email and Church Calendar button** (since December 1, 2026): at the top of the
  home page, under the chapel's phone number (`_includes/hero.html`). The email is `email:`
  under `chapel:` in `_config.yml`. The button opens the Church Calendar page
  (`calendar.html`, `/calendar/`), which shows the calendar's pages: December 2026 and
  January 2027, then the page of explanations (the Calendar Guide, fast and abstinence).
  Under it and the language buttons (since December 20, 2026), a **Latest Sermon** button
  takes visitors down to the Latest Sermon on the same page, on every language's home page
  (its words are `latest_sermon` in `_data/i18n.yml`).
- **Background music** (since December 7, 2026): the home page plays the Sacred Heart
  Singers (since December 28, 2026, two songs from Christmas Day, "Angelic Voices Soar at
  Chris+mas") on a loop,
  and under the Next Holy Latin Mass card (since December 20, 2026; under the Church
  Calendar button before) a credit names them, with a **Play on YouTube** button and, to its right, a **Play MP3** /
  **Pause MP3** button. Edit `_data/music.yml`: `credit`, `title` and `occasion` (the three
  lines of the credit; a + in a word of the title is drawn as a small cross), `file` (the MP3 the page plays, in `assets/music/`), `drive_id` (the same MP3's
  Google Drive file ID, opened by the MP3 button when a browser runs no scripts), `youtube`
  (the video's ID) and `volume` (0 to 1). Browsers don't let a page start sound by itself
  until the visitor taps, clicks or presses a key on it, so most visitors hear the music from
  their first tap or click on the home page. Pause MP3 keeps it quiet for the rest of that
  visit; the next visit plays it again. This MP3 is the one exception to "MP3s and PDFs on Google Drive"
  below: Drive won't let other websites play its files. To change the music, put the new MP3
  in `assets/music/`, delete the old one, and change `title`, `occasion`, `file`, `drive_id` and `youtube`. To turn
  it off, leave `file` empty (`file: ""`).
- **Church Calendar page** (`calendar.html`): each month is one `<figure>`, in order, then
  the guide page. The guide page is a picture on Immaculate Conception's website (that
  church names each month's picture after the month, e.g. `Nov.png`, shown here until
  December 1, 2026; find a new one on its home page). December and January are photos of the printed calendar, straightened,
  turned upright and brightened, in `assets/img/` (`calendar-2026-12.jpg`,
  `calendar-2027-01.jpg`). When a month is over, delete its `<figure>` and update the title,
  the description and the first sentence at the top of the file. The home page button
  says just "Church Calendar", so it needs no change.
- **New to the Chapel?**: its text (the welcome, the conditions for receiving Holy
  Communion, each list line a `<li>`, and why the Chair of Saint Peter is vacant) is in
  `index.html`, above its row of buttons (Dress Code, Modesty in Dress, Father Craig on
  Modesty (Audio), Bishop Pivarunas’ Pastoral Letter on Modesty, Profession of Faith,
  Baltimore Catechism, Parish Registration, Call). The two modesty buttons link to files on
  the website of Immaculate Conception Catholic Church in Sartell, Minnesota
  (immaculateconceptioncmri.org); if that church moves them, the buttons stop working and
  need the new addresses. Parish Registration opens the chapel's own page
  (`parish-registration.html`, `/parish-registration/`): how to become a parishioner with a
  Parishioner Information Form from the vestibule, then Contact Us, Call and New to the
  Chapel? buttons. Edit its three paragraphs there. "Parishioner Information Form" in the
  first paragraph opens the chapel's printable form, `parishioner-information-form-2026-12-28.pdf` on Google Drive
  (`public` → `pdf`)   (front and back, each 8.5 × 5.5 inches, with the chapel's mural and name). To change the
  form, edit `_branding/parishioner-information-form.html` and render the PDF again with the
  Chrome command at the top of that file (it writes the PDF into the Drive folder).
- **The Liturgical Year** (the day's video, under Latest Sermon): edit
  `_data/liturgical_year.yml`. Each day, take the InPrincipio Podcast's video for that day's
  saint or feast from <https://www.youtube.com/@InPrincipioCast/videos>, and change `title:`
  (for example `"St. Felix of Valois (November 20)"`) and `youtube:` (the id after `v=` in the
  video's address). If this year's video isn't posted yet, search YouTube for the channel's
  video from an earlier year (November 23, 2026 used last year's "Pope St. Clement I").
  Delete `youtube:` to hide the section.
- **Latest Sermon** (above The Liturgical Year): needs no editing. It always shows the first
  video in `_data/sermons.yml` (see Media page below), with its "Listen (MP3)" and "More
  sermons" buttons. Older sermons are not given their own cards on the home page. The
  "Updated …" date line above its heading comes from `_data/notices.yml` (see Chapel News).
  Since December 1, 2026, `home_videos:` in `_data/sermons.yml` adds more video cards under
  the latest sermon, with the same fields as a Featured Content card (see
  `_data/featured.yml`). It is `home_videos: []` (the latest sermon alone) since
  December 7, 2026.
- **Chapel News**: it can open with large video cards, two to a row: `videos:` in
  `_data/notices.yml`, with the same fields as a Featured Content card (see
  `_data/featured.yml`); there are none since December 6, 2026 (`videos: []`). Under them
  comes the main text, near the top of `index.html`, in a
  centered column (the side-altar photo beside it was removed that day). The text
  opens with the latest news. Parish Registration comes right after it (since December 26,
  2026; it was first until then): the same three paragraphs as the Parish Registration page
  (spaced apart), linking to the Parishioner Information Form;
  change both together.
  To show a link there as a brown button (like "All 2026 Fatima Conference Lectures"), copy that line:
  `<p class="rich__button"><a class="btn" href="…" target="_blank" rel="noopener">Button words</a></p>`.
  The "Updated …" date line is `updated:` in `_data/notices.yml`; change its date when you
  post news. Since November 24, 2026 it is shown above the Latest Sermon heading, not under
  the Chapel News heading. An article can be linked on its own line under the date line with
  `article:` in the same file (`title`, `by`, optional `note` words after a comma, `url`);
  a `url` on another website opens in a new tab, one on this site (like
  `/calendar/`) in the same tab. Under it, `links:` adds buttons (`title`, an optional
  second line `subtitle`, `url`). It is empty (`article: {}`) since December 25, 2026, when
  the Saint Andrew Christmas Novena, its video button and its Devotions card came off; the
  comment there says how to bring them back. Since December 20, 2026, buttons follow, right
  above the Latest Sermon heading; since December 21 there are eight: Baltimore Catechism No. 2
  and its audiobook, the Douay-Rheims Bible, the Tridentine Mass missal, the 1937 Lasance
  missal, The Secret of the Rosary and its audiobook, and the CMRI's "How to Pray the Rosary".
  They are `buttons:` in the same file (`title`, `url`, an optional second line `subtitle`,
  and the translated `title_es`/`_vi`/`_ja`/`_it`); add, reorder or delete them there, or write
  `buttons: []` for none. On a computer the first two share the first row and the rest go
  three to a row; on a tablet or a phone they are one under another. On the Spanish,
  Vietnamese, Japanese and Italian home pages a button says "in English" under its title unless
  it has a link in that language (`url_es`, `url_vi`, `url_ja`, `url_it`). Short
  extra notices go in the same file under `items:`, each as a
  `text:` block (links are written as `[words](https://address)`).
- **Featured Content** (the CMRI article "The Miraculous Medal" by Rev. Fr. Dominic Radecki,
  CMRI, first since November 27, 2026; the Christ the King Holy Latin Mass excerpt and, under it, that day's
  sermon, "The Kingship of Christ"; the Fatima Conference recordings): edit `_data/featured.yml`. A card with `type: video` plays a YouTube video inside the card (`youtube:` is the id after
  `v=` in the address; `start: 14` begins 14 seconds in). A video can also be a file kept on
  the site: put an `.mp4` in `assets/video/` and a still picture in `assets/img/`, and give the
  card `file:` and `poster:` instead of `youtube:`. GitHub refuses any file over 100 MB, so
  compress videos first (the November 15, 2026 sermon is about 80 MB for 16½ minutes), and
  remember the whole site should stay under about 1 GB. Add `audio:` (an MP3's Google
  Drive link, see "MP3s and PDFs on Google Drive" below) to a video card for a "Listen (MP3)" button under the video. `type: link`
  opens another page, with an optional picture and button text. Cards show two to a row
  (`wide: true` makes one fill a row, picture or video on the left). After the cards, books can
  stand under their own heading: `groups:` at the end of the file names a section of the Resources
  page, and the home page shows that section's heading and books, each with a "Read the book"
  button (since December 29, 2026: Catholic Apologetics, ten books). Add, change or take off
  such a book in `_data/resources.yml` only; the home page and the Resources page both follow.
- **Media page** (`/sermons/`, "Media" in both menus; it was called the Sermons page until
  November 17, 2026, and keeps its address so old links work): edit `_data/sermons.yml`.
  The Media menu lists the page's sections in the page's order; when you add, rename or
  move a section, update the Media lists in `_data/navigation.yml` and its Spanish,
  Vietnamese, Japanese and Italian twins (`navigation_es.yml`, `navigation_vi.yml`,
  `navigation_ja.yml`, `navigation_it.yml`) too (see Menus below).
  - **Video Sermons** (the top of the page): the `videos:` list, newest first. The first
    video is shown large as the Latest Sermon, and also in the Latest Sermon section of the home page;
    the others form the Video Sermon Archive under it. Each has `title`, `by`, `text`, either
    `file:` + `poster:` (an `.mp4` in `assets/video/` and a picture in `assets/img/`) or
    `youtube:` (with an optional `start:`), and an optional `audio:` (the MP3's Google Drive link), shown as a "Listen
    (MP3)" button on the home page's latest-sermon card only: the video cards on the Media
    page have no MP3 button, so also list the MP3 under "Sermons at the Chapel" (below).
    For a new sermon video, add it at the top of `videos:` and leave the older ones in
    place: they move into the archive by themselves, and the home page updates too. Each
    video file stays on the site, so keep an eye on the 1 GB limit (see Featured Content).
  - **Holy Latin Mass and Excerpts** (after Video Sermons since December 20, 2026; it was
    the top of the page until then): `mass_videos:`, recordings of the
    Holy Latin Mass, whole or in part, newest first. It has a `title`, a `description` and
    its `videos`, written like the chapel videos above, with a `label` (such as Excerpt).
    A video filmed with the phone held upright gets `portrait: true` (a tall frame instead
    of a wide one), and `wide: true` lets a card fill the row with the text beside it.
  - **Other video sections** (`video_groups:`), after the chapel's videos: "Selected Sermons
    or Lectures of Bishop Pivarunas". Each section has a `title`, an optional `description`
    and its `videos`, newest first, written like the chapel videos, plus an optional `label`
    (the small word above the title, such as Lecture or Interview). A video can also have
    `links:`, a list of `title` and `url`, each shown as a button on its card (the "Strike
    the Shepherd" lecture links to the False Ecumenism Booklet). Chapel News on the home
    page shows only the bishop's latest talk and links to this section; when a new talk
    goes into Chapel News, add it at the top of this section too.
  - **MP3 sermons**: the `groups:` ("Sermons at the Chapel", "Sermons of the Saints"). Every
    chapel sermon MP3 goes in "Sermons at the Chapel", whether or not the sermon also has a
    video. Each has `title`, `by`, `text` and `url` (the MP3's Google Drive link, or another
    web address). Put a new chapel sermon at the top of its group.
- **MP3s and PDFs on Google Drive** (since November 30, 2026): the website keeps no MP3s or
  PDFs of its own, so they don't count toward its 1 GB limit. They are in the chapel's Google
  Drive (info@olmhtchurch.org): sermon MP3s in the folder `public` → `mp3`, PDFs (bulletins,
  forms, booklets, documents) in `public` → `pdf`. To add one: upload it to that folder,
  keeping a name like `sermon-2026-11-29-craig.mp3` or `bulletin-2026-11-29-english.pdf`;
  right-click it → **Share** → under "General access" choose **Anyone with the link**
  (Viewer) → **Copy link**. Paste that link wherever the site asks for the file (`url:`,
  `audio:`, `pdf:`, `file=`). It looks like `https://drive.google.com/file/d/…/view?usp=sharing`
  and opens Drive's player or PDF viewer, which has a download button. Don't put MP3s or PDFs
  in `assets/` (the one exception is the home page's background music, above).
- **About page** (`/about/`): the chapel's story is written in `about.html`, beside the
  photo of the Sacred Heart statue in roses. Below it, each summary in `_data/about.yml` is
  its own band (light gray and white in turn) with its picture on the left, then the right:
  Bishop Thuc, Bishop Moisés Carmona, Bishop Pivarunas, the CMRI, Submission to the
  Magisterium and Our Lady of Fatima. Each has an `id` (its address,
  such as `/about/#bishop-thuc`), an optional `label` (the small brown line), a `title`, an
  `image` with `image_alt`, the summary `text`, and `links` (buttons: the first brown, the
  rest outlined; web addresses open in a new tab). `frame: true` shows the whole picture on
  white with a thin border, for a crest or a letter's first page. Bishop Carmona's letter,
  Bishop Pivarunas's biography and the CMRI's history are on cmri.org; Bishop Thuc's
  declaration and the Submission letter are documents on this site (see `about:` under
  "A new document"). Since November 19, 2026 these five are not in the ☰ menu. The last
  band, Our Lady of Fatima (since December 17, 2026), gathers the five links that were the
  ☰ menu's "Our Lady of Fatima" group: Our Lady's Fatima Message, the Sun Miracle and
  Josue 10:13, Pope Urban VIII and Galileo (documents on this site), "Was the Fatima Prayer
  Changed?" and the CMRI's 2026 Fatima Conference; its picture is the Dress Code page's
  statue of Our Lady of Fatima.
- **True Papacy page** (`/true-papacy/`, since November 30, 2026): built the same way as
  the About page. The chapel's position, beside the picture of Pope Boniface VIII, is
  written in `true-papacy.html`. Below it come three parts from `_data/true_papacy.yml`:
  The Papacy, The Great Apostasy and Toward a True Pope (addresses such as
  `/true-papacy/#the-papacy`). Each part opens with a brown band (`eyebrow`, `title`,
  `intro`) and lists its `items`, with the same fields as the About page's summaries.
  An item may have a `youtube` id in place of a picture: the video plays on the page when
  it is clicked. An item with neither shows its text alone, centered. Each summary says
  whose talk or writing it is, since priests and bishops outside the CMRI speak for
  themselves. These talks and writings used to be separate links in the ☰ menu
  ("Catholic Papacy and Unity" and the five links under it) and on the Resources page.
- **Prayer intentions and quotes**: `_data/prayer.yml`.
- **Devotions** (the video cards near the bottom): `_data/devotions.yml`. Each card has a
  `group` label, a `title`, a `youtube` id or an `image` (or neither, for a text card), optional
  `text`, `wide: true` for a whole row, and an optional `id` for linking straight to the card
  (`/#that-id`). Optional `buttons:` go at the bottom of a card (`title`, an optional second
  line `subtitle`, `url`; another website opens in a new tab). Write `&nbsp;` between two words to keep them together
  when a button's words wrap on a phone.
- **Menus**: `_data/navigation.yml`. Since December 17, 2026 the site has one menu,
  `primary`: on a computer or a wide tablet (1024 pixels and wider) it is the row of links
  under the chapel's name, and on phones and narrower screens it is the ☰ menu, which shows
  only there. Links beginning with `http` open in a new tab. An item with `children:` has a
  list of links under it: in the row of links the list drops down when the mouse is over it,
  and in the ☰ menu the item is a link with a small arrow beside it that opens the list.
  True Papacy drops down the page's three parts, Media the Media page's sections, and Dress
  Code the links of the Resources page's Modesty section (seven since December 20, 2026; keep
  them the same, in all four languages' menus). Resources
  has `sections: resources` instead of `children:`: its list is the Resources page's sections,
  read from `_data/resources.yml`, so it never needs changing here. A link to one section of a
  page is the page's address, `#` and the section's id, such as `/sermons/#video-sermons`.
  Documents and links to other websites are not in the menus: they are on the Resources page
  (until December 17, 2026 the ☰ menu also listed them, in groups). The pages summarized on
  the About page (including the Fatima links) are reached from there, and so are the talks
  on the True Papacy page.
- **Resources page** (`/resources/`, since December 17, 2026 the old Documents page, the old
  Resources page of links and the links that were only in the ☰ menu, in one): a list of its
  sections at the top (on a computer it stays in view at the left and marks the section you
  are reading), then each section of `_data/resources.yml` as cards, each with a picture, a
  small line saying what it is and where it opens ("PDF · archive.org"), the title and a
  short description of one sentence or less; the whole card is the link. `/documents/` now
  opens this page. To add a link, add a card to a section in `_data/resources.yml`: `title`,
  `url`, `kind` (Website, PDF, Book, Article, Video, Audio, Page, Store), `summary`, and either
  `image` (a picture in `assets/img/`), `youtube` (a YouTube video's id: the card shows the
  video's picture) or `cover` (the words on a brown cover). A document of this site is just
  `doc: <its file name>`: its title, picture and summary come from the document. The comments
  at the top of the file explain every setting, and a new section (`id`, `title`,
  `description`, `items`) appears in the list of sections and in the menus by itself.
- **A new document**: add a file to `_documents/`, for example `_documents/apostles-creed.md`:

  ```
  ---
  title: Apostles' Creed
  summary: The ancient baptismal creed of the Roman Church.
  image: /assets/img/trinity-coronation.jpg
  image_alt: Painting of the Holy Trinity
  text_size: sm
  ---
  I believe in God, the Father almighty, Creator of heaven and earth...
  ```

  Markdown (`.md`) or HTML (`.html`) files both work. Optional settings: `title_style`
  (`large` or `plain`), `subtitle`, `subtitle_style` (`plain`, `plain-lg`), `image_position: right`,
  `intro`, `text_align: center`, `theme: brown`, and `pdf` (the PDF's Google Drive link) /
  `pdf_title` / `pdf_thumb` / `pdf_link_text` to embed a PDF, and `content_lang` for a document
  written in another language (`ja` or `vi`, as the Japanese and Vietnamese Penny Catechisms
  have), so its title and text show in that language's letters and fonts. The page appears at `/documents/<file-name>/`;
  to list it on the Resources page, add `- doc: apostles-creed` to a section of
  `_data/resources.yml` (the document then names that section above its title, links back to
  it, and lists the section's other cards at the end). A document summarized on the About page also gets
  `about:` with its summary's `id` in `_data/about.yml` (Bishop Thuc's declaration has
  `about: bishop-thuc`): it then opens with a light gray title band, "About" above the
  title linking back to its summary, the picture in the About page's frame, and a "Back to
  About" button at the end.
- **A new page**: copy `dress-code.html`, change the front matter (`title`, `permalink`) and the
  content, then add a link in `_data/navigation.yml`.
- **Videos** on other pages: `{% include video.html id="YOUTUBE_ID" title="Title" %}`. Add `start="14"`
  to begin playback 14 seconds in (the `t=14s` part of a YouTube link). For a click-to-play
  thumbnail that loads YouTube only when clicked, use `youtube-facade.html` with the same settings.
  A **Rumble** video (since December 1, 2026) works the same way on a card: `rumble:` (the video's
  address), `rumble_id:` and `poster:`, as explained at the top of `_data/featured.yml`; on other
  pages, use `rumble-facade.html` (`id`, `url`, `poster`, `title`).
- **PDFs**: upload the file to the chapel's Google Drive (see "MP3s and PDFs on Google Drive") and use
  `{% include pdf-viewer.html file="https://drive.google.com/file/d/…/view" title="Heading" %}`:
  it shows the PDF in Drive's own viewer, with a download link above it.
- **Colors and fonts**: `_sass/olmht/_variables.scss` (the main brown can also be set with
  `theme_color` in `_config.yml`).

## The Spanish pages

Since December 19, 2026 the site has Spanish pages under **olmhtchurch.org/es/**: the home
page (`es/index.html`) and Spanish twins of About (`/es/acerca-de/`), True Papacy
(`/es/verdadero-papado/`), Dress Code (`/es/codigo-de-vestimenta/`), Media (`/es/multimedia/`),
Resources (`/es/recursos/`; the Spanish Documents page, `/es/documentos/`, was merged into it on
December 17, 2026, like the English one), Contact Us (`/es/contacto/`), Donation
(`/es/donativos/`), Parish Registration (`/es/registro-parroquial/`) and the Church Calendar
(`/es/calendario/`). Every page has an **English · Español** switch in the header,
the ☰ menu and the footer, and the English home page has a **Página en español** button (with
a small Spanish flag) beside Church Calendar. In Spanish, "Holy Latin Mass" is always
**Santa Misa en latín** (since 2026-12-19, with "latín" in lowercase, as cmri.org writes "la Misa
en latín").

The Spanish pages use the **same data files** as the English ones, so a schedule change or a
new video is made once. For the Spanish words, a line gets a twin with `_es` added to its
name, beside it in the same block. Where the twin is missing, the English shows on the Spanish
page, so nothing breaks if you forget. For example:

```yaml
  - date: "Sunday, December 20, 2026"
    time: "8:00 AM"
    feast: "Fourth Sunday of Advent"
    feast_es: "Cuarto Domingo de Adviento"
```

Dates, days and priests' titles ("Rev. Father" becomes "Rvdo. P.", "Father" "Padre") are put
into Spanish by themselves. With the daily and weekly updates:

- `_data/notices.yml`: the date line (`updated`) has no Spanish twin: the Spanish home page
  shows the English line, which the nightly update changes every day.
- `_data/liturgical_year.yml`: the same for the video's `title` (its `by_es` and `text_es` stay).
- `_data/schedule.yml`: each Mass's `feast` has a `feast_es` (and a `note` a `note_es`).
- `_data/sermons.yml`: a new sermon gets `title_es` and `text_es`.
- New cards in `featured.yml`, `devotions.yml`, `about.yml`, `true_papacy.yml` get `title_es`, `text_es` and so on;
  each file's top comment lists its Spanish fields.
- `_data/resources.yml`: a new section gets `title_es` and `description_es`, a new card
  `title_es`, `summary_es` and `cover_es` (and `url_es` when it goes to a page that has a Spanish twin).

Text written straight into a page (New to the Chapel?, Chapel News, the About story, the Dress
Code page …) is written in Spanish in its twin in `es/`: when you change the English page,
change the Spanish one too. Each English page names its twin in a comment at its top. Menus:
`_data/navigation_es.yml` (keep it in step with `navigation.yml`).

The documents themselves (papal documents, Bishop Thuc's declaration …) are not translated; the
Spanish Resources page lists them with Spanish titles, marked "En inglés", or links cmri.org's
own Spanish text where it has one (`url_es`: Archbishop Thuc's declaration, the Athanasian Creed,
Bishop Pivarunas's pastoral letter on modesty, the Miraculous Medal). The Spanish follows the
wording of cmri.org's Spanish pages ("Rvdo. P.", "Congregación María Reina Inmaculada", "Santa
Misa en latín"), checked against them on December 19, 2026.

## The Vietnamese pages

Since December 19, 2026 the site has Vietnamese pages under **olmhtchurch.org/vi/**: the home
page (`vi/index.html`) and Vietnamese twins of About (`/vi/gioi-thieu/`), True Papacy
(`/vi/ngoi-giao-hoang/`), Dress Code (`/vi/trang-phuc/`), Media (`/vi/da-phuong-tien/`),
Resources (`/vi/tham-khao/`; the old address of the Vietnamese Documents page, `/vi/tai-lieu/`,
leads there), Contact Us (`/vi/lien-he/`), Donation (`/vi/dang-cung/`), Parish Registration
(`/vi/ghi-danh/`) and the Church Calendar (`/vi/lich-giao-hoi/`). Every page has an
**English · Tiếng Việt** switch in the header, the ☰ menu and the footer, and the English home
page has a **Trang tiếng Việt** button (with a small flag) beside Church Calendar. In
Vietnamese, "Holy Latin Mass" is always **Thánh Lễ Latinh**.

The Vietnamese pages use the **same data files** as the English ones, so a schedule change or a
new video is made once. For the Vietnamese words, a line gets a twin with `_vi` added to its
name, beside it in the same block. Where the twin is missing, the English shows on the
Vietnamese page, so nothing breaks if you forget. For example:

```yaml
  - date: "Sunday, December 20, 2026"
    time: "8:00 AM"
    feast: "Fourth Sunday of Advent (St. Dominic of Silos, Ab)"
    feast_vi: "Chúa Nhật thứ Tư Mùa Vọng (Thánh Đaminh thành Silos, Viện phụ)"
```

Dates, days, times and "Father" are put into Vietnamese by themselves. With the daily and
weekly updates:

- `_data/notices.yml`: the date line (`updated`) has no Vietnamese twin: the Vietnamese home
  page shows the English line, which the nightly update changes every day.
- `_data/liturgical_year.yml`: the same for the video's `title` (its `by_vi` and `text_vi` stay).
- `_data/schedule.yml`: each Mass's `feast` has a `feast_vi` (and a `note` a `note_vi`).
- `_data/sermons.yml`: a new sermon gets `title_vi` and `text_vi`.
- New cards in `featured.yml`, `devotions.yml`, `about.yml`, `true_papacy.yml` get `title_vi`,
  `text_vi` and so on; each file's top comment lists its twins.
- `_data/resources.yml`: a new section gets `title_vi` and `description_vi`, a new card
  `title_vi`, `summary_vi` and `cover_vi` (and `url_vi` when it goes to a page that has a
  Vietnamese twin).

Text written straight into a page (New to the Chapel?, Chapel News, the About story, the Dress
Code page …) is written in Vietnamese in its twin in `vi/`: when you change the English page,
change the Vietnamese one too. Each English page names its twin in a comment at its top. Menus:
`_data/navigation_vi.yml` (keep it in step with `navigation.yml`). The documents themselves
(papal documents, Bishop Thuc's declaration …) are not translated; the Vietnamese Resources page
lists them with Vietnamese titles, marked "Tiếng Anh".

## The Japanese pages

The same ten pages in Japanese are in `ja/` (addresses `/ja/`, `/ja/about/`, `/ja/true-papacy/`,
`/ja/dress-code/`, `/ja/sermons/`, `/ja/resources/`, `/ja/contact-us/`, `/ja/donation/`,
`/ja/parish-registration/`, `/ja/calendar/`: the English addresses under `/ja/`), with their
menus in `_data/navigation_ja.yml` and twins named with `_ja` (`feast_ja`, `title_ja` …) beside
the `_vi` ones, kept up the same way. A new priest's name needs a line in the `titles` of the
`ja:` block of `_data/i18n.yml`, where each name is written as in the Japanese bulletin
("マーティン・マリー・セントマン神父（CMRI）").

They have been **on the website since December 19, 2026**, published before a Japanese speaker
could review them (the review sheet, from `_branding/site-review.py ja`, waits for a reviewer;
make the corrections here when it comes back). Every page has the **日本語** link in the
language switch, the ☰ menu and the footer, and the English home page has a **日本語のページ**
button.

## The Italian pages

The same ten pages in Italian are in `it/` (addresses `/it/`, `/it/chi-siamo/`,
`/it/vero-papato/`, `/it/codice-di-abbigliamento/`, `/it/multimedia/`, `/it/risorse/`,
`/it/contatti/`, `/it/donazioni/`, `/it/registrazione-parrocchiale/`, `/it/calendario/`), with
their menus in `_data/navigation_it.yml` and twins named with `_it` (`feast_it`, `title_it` …)
beside the `_ja` ones, kept up the same way. In Italian, "Holy Latin Mass" is always **Santa
Messa in latino**, "Holy Day of Obligation" is **Festa di precetto**, and **Sacramenti** has a
capital S. Dates, days, times and "Father" ("Padre") are put into Italian by themselves.

They were made on December 30, 2026, and an Italian speaker has not reviewed them yet. Bible
verses are quoted from Archbishop Antonio Martini's Catholic translation of the Vulgate. Where
another website has the same text in Italian, the Italian pages link it (`url_it`: Archbishop
Thuc's declaration, Bishop Carmona's letter, Bishop Pivarunas's biography and his pastoral
letter on modesty on cmri.org, and the Open Letter on unamsanctam.org). Every page has the
**Italiano** link in the language switch, the ☰ menu and the footer, and the English home page
has a **Pagina in italiano** button. On phones the switch is two rows of two short names, so that
the chapel's name keeps its room.

## Publishing on GitHub Pages (free hosting)

1. Create a GitHub account and a new repository (for example `church-website`).
2. Put this folder in the repository and push it (GitHub Desktop is the easiest way).
3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
   The included workflow builds the site on every push to `main` and publishes it at
   `https://<username>.github.io/church-website/`.
4. To use the Chapel's own domain, point the domain's DNS at GitHub Pages and enter the domain
   under **Settings → Pages → Custom domain**. Because the site is published by a GitHub
   Actions workflow, no `CNAME` file is needed (GitHub ignores it).

`_config.yml` has `url` and `baseurl` settings; the workflow fills in `baseurl` automatically
for project sites, and it should stay empty for a custom domain.

### How olmhtchurch.org is connected

The site is published from the `ourladymhtchurch/ourladymhtchurch.github.io` repository, with
`olmhtchurch.org` set as its custom domain. The domain is registered at GoDaddy, and its DNS
records there point to GitHub:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `ourladymhtchurch.github.io` |
| TXT | `_github-pages-challenge-ourladymhtchurch` | GitHub's domain-verification code |

The MX, TXT (`@`), autodiscover, lync, sip and msoid records belong to the Chapel's Microsoft
365 email. Leave them as they are.

The old addresses from the GoDaddy site (for example `/profession-of-faith`) redirect to the
new document pages, so existing links keep working.

## Notes

- The chapel's email, info@olmhtchurch.org, is `email` under `chapel` in `_config.yml`. It
  is shown under the phone number at the top of the home page and on the Contact Us page. Its message form can't send email
  by itself (the site has no mail server): Send opens the visitor's own email app with a
  message to that address, their name, email and message filled in, and a note asks them to
  press Send there. To have the form send messages directly instead, sign up with a form
  service and add its address to the form in `contact-us.html` (see the comment there).
- The Donate buttons are the chapel's PayPal donate button: on the donation page, and in the
  "Donate" band at the bottom of the home, About and Contact Us pages. Their PayPal button id
  is `paypal_button_id` in `_config.yml`, so changing it there updates every button. (After
  editing `_config.yml`, restart the preview to see the change.) The appeal above every Donate
  button ("For the greater love and glory of Almighty God…") and the button itself are in
  `_includes/paypal-donate.html`, so one edit there changes all four pages.
- Search engines get a sitemap and page descriptions automatically (jekyll-seo-tag, jekyll-sitemap).
