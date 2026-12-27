# The Capital investor board

31 African ventures, each with a feature tour, an elevator pitch, an indicative price per share and its main risk.
Each venture also has a one-page 9:16 slide to share as a JPEG or PDF: add `-slide` to its link, for example `#ruralbnb-slide`.
Add `-pack` for the nine-slide investor pack (PDF or JPEG). Its words live in `pack.json` and can be edited on the Pack tab at `/admin/`. The font in `t/` is Bricolage Grotesque, under the SIL Open Font License.

Live site: https://thecapitalafrica.vercel.app/ (this shows the GitHub Pages site under a shorter address)

- `index.html`: the page
- `ventures.json`: names, pitches and scores behind each price
- `features.json`: feature tour text
- `videos.json`: the videos shown for each venture. The files and their cover pictures are in `v/`. Add `-video` to a venture link to play its short video, for example `#ruralbnb-video`.
- `f/` tour pictures, `h/` venture photos, `l/` logos

Prices come from a scoring model. This is not a public offer of shares.

## Editing

Sign in at https://carljoshuancube.github.io/theCapital/admin/ (`admin/index.html`). Edits are saved in a Neon database and laid over the JSON files here. `cloud.js` holds the public database addresses; only signed-in editors can save.
